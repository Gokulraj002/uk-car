<?php
// Everything the admin panel can change. index.php has already checked the sign-in and the form token.
declare(strict_types=1);

function save(string $page, array $admin): never
{
    $do = field('do', 20);
    $id = (int) ($_POST['id'] ?? 0);
    match ($page) {
        'enquiries' => save_enquiry($do, $id),
        'prices' => $do === 'add' ? add_extra() : save_prices(),
        'gallery' => save_gallery($do, $id),
        'reviews' => save_review($do, $id),
        'settings' => save_settings(),
        'account' => save_account($do, $id, $admin),
    };
}

function save_enquiry(string $do, int $id): never
{
    if ($do === 'delete') {
        query('DELETE FROM enquiries WHERE id = ?', [$id]);
        go('', 'Enquiry deleted.');
    }
    $status = field('status', 20);
    if (!isset(STATUSES[$status])) throw new DomainException('Choose a status.');
    query('UPDATE enquiries SET status = ?, admin_notes = ? WHERE id = ?', [$status, field('admin_notes', 5000), $id]);
    go("?id=$id", 'Saved.');
}

function save_prices(): never
{
    $packages = is_array($_POST['package'] ?? null) ? $_POST['package'] : [];
    $extras = is_array($_POST['extra'] ?? null) ? $_POST['extra'] : [];
    db()->beginTransaction();
    try {
        foreach (query("SELECT id, name FROM services WHERE kind = 'package'")->fetchAll() as $s) {
            if (!is_array($row = $packages[$s['id']] ?? null)) continue;
            $p = array_map(fn($size) => pounds($row[$size] ?? '', "{$s['name']}, " . SIZES[$size]), ['small', 'medium', 'large', 'xl']);
            $empty = count(array_filter($p, 'is_null'));
            if ($empty !== 0 && $empty !== 4) throw new DomainException("{$s['name']}: fill in all four prices, or leave all four empty for \"price on request\".");
            query('UPDATE services SET price_small = ?, price_medium = ?, price_large = ?, price_xl = ? WHERE id = ?', [...$p, $s['id']]);
        }
        foreach (query('SELECT id, name FROM extras')->fetchAll() as $e) {
            if (!is_array($row = $extras[$e['id']] ?? null)) continue;
            [$from, $to] = extra_prices($row, $e['name']);
            query('UPDATE extras SET price_from = ?, price_to = ?, visible = ? WHERE id = ?', [$from, $to, isset($row['visible']) ? 1 : 0, $e['id']]);
        }
        db()->commit();
    } catch (Throwable $e) {
        db()->rollBack();
        throw $e;
    }
    go('?page=prices', 'Prices saved. The website shows them now.');
}

function extra_prices(array $row, string $name): array
{
    $from = pounds($row['from'] ?? '', $name);
    $to = pounds($row['to'] ?? '', $name) ?? $from;
    if ($from === null && $to !== null) throw new DomainException("$name: fill in the first price too.");
    if ($to < $from) throw new DomainException("$name: the second price must not be lower than the first.");
    return [$from, $to];
}

function add_extra(): never
{
    $name = field('name', 150);
    $category = field('category', 10);
    if ($name === '') throw new DomainException('Enter a name for the extra.');
    if (!in_array($category, ['exterior', 'interior'], true)) throw new DomainException('Choose exterior or interior.');
    [$from, $to] = extra_prices(['from' => $_POST['from'] ?? '', 'to' => $_POST['to'] ?? ''], $name);
    query('INSERT INTO extras (id, name, category, price_from, price_to, sort) SELECT ?, ?, ?, ?, ?, COALESCE(MAX(sort), 0) + 1 FROM extras', ['x-' . bin2hex(random_bytes(5)), $name, $category, $from, $to]);
    go('?page=prices', "$name added. The website shows it now.");
}

function save_gallery(string $do, int $id): never
{
    if ($do === 'delete') {
        $row = query('SELECT * FROM gallery WHERE id = ?', [$id])->fetch();
        query('DELETE FROM gallery WHERE id = ?', [$id]);
        foreach ($row ? [$row['before_image'], $row['after_image']] : [] as $file) @unlink(WEB_ROOT . '/uploads/' . basename($file));
        go('?page=gallery', 'Photos deleted.');
    }
    if ($do === 'toggle') {
        query('UPDATE gallery SET visible = 1 - visible WHERE id = ?', [$id]);
        go('?page=gallery', 'Saved.');
    }
    // PHP empties the form when the photos are bigger than the host allows.
    $title = field('title', 150);
    $alt = field('alt', 200);
    if ($title === '' || $alt === '') throw new DomainException('Fill in the title and the description.');
    $before = store_photo('before', 'Before photo');
    try {
        $after = store_photo('after', 'After photo');
    } catch (DomainException $e) {
        @unlink(WEB_ROOT . "/uploads/$before");
        throw $e;
    }
    query('INSERT INTO gallery (title, alt, before_image, after_image) VALUES (?, ?, ?, ?)', [$title, $alt, $before, $after]);
    go('?page=gallery', 'Photos added. The website shows them now.');
}

/** Redraws the photo as a new file, which removes hidden data such as the location, and anything that is not a picture. */
function store_photo(string $input, string $label): string
{
    $file = $_FILES[$input] ?? null;
    if (!$file || is_array($file['error']) || $file['error'] === UPLOAD_ERR_NO_FILE) throw new DomainException("$label: choose a photo.");
    if (in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)) throw new DomainException("$label: the photo is too big for this host (limit " . ini_get('upload_max_filesize') . ').');
    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) throw new DomainException("$label: the upload did not finish. Try again.");

    $info = @getimagesize($file['tmp_name']);
    $open = [IMAGETYPE_JPEG => 'imagecreatefromjpeg', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_WEBP => 'imagecreatefromwebp'][$info[2] ?? 0] ?? null;
    if (!$open || !function_exists($open)) throw new DomainException("$label: use a JPG, PNG or WebP photo.");
    if ($info[0] * $info[1] > 40_000_000) throw new DomainException("$label: the photo is over 40 megapixels. Make it smaller first.");
    @ini_set('memory_limit', '512M');
    $image = @$open($file['tmp_name']);
    if (!$image) throw new DomainException("$label: this photo could not be read.");

    if ($info[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
        $turn = [3 => 180, 6 => -90, 8 => 90][@exif_read_data($file['tmp_name'])['Orientation'] ?? 0] ?? 0;
        if ($turn) $image = imagerotate($image, $turn, 0);
    }
    if (imagesx($image) > 1600) $image = imagescale($image, 1600);
    imagepalettetotruecolor($image);

    $webp = function_exists('imagewebp');
    $name = bin2hex(random_bytes(12)) . ($webp ? '.webp' : '.jpg');
    $path = WEB_ROOT . "/uploads/$name";
    if (!is_dir(WEB_ROOT . '/uploads')) @mkdir(WEB_ROOT . '/uploads', 0755);
    if (!($webp ? @imagewebp($image, $path, 82) : @imagejpeg($image, $path, 85))) throw new DomainException("$label: the host could not save the photo. Check that the uploads folder can be written to.");
    return $name;
}

function save_review(string $do, int $id): never
{
    if ($do === 'delete') {
        query('DELETE FROM reviews WHERE id = ?', [$id]);
        go('?page=reviews', 'Review deleted.');
    }
    if ($do === 'toggle') {
        query('UPDATE reviews SET visible = 1 - visible WHERE id = ?', [$id]);
        go('?page=reviews', 'Saved.');
    }
    $name = field('name', 100);
    $body = field('body', 2000);
    if ($name === '' || $body === '') throw new DomainException('Fill in the customer name and the review.');
    if (!isset($_POST['genuine'])) throw new DomainException('Tick the box to confirm this is a real review.');
    query('INSERT INTO reviews (name, vehicle, body, source) VALUES (?, ?, ?, ?)', [$name, field('vehicle', 120), $body, field('source', 100)]);
    go('?page=reviews', 'Review added. The website shows it now.');
}

function save_settings(): never
{
    $s = [
        'phone' => field('phone', 30),
        'email' => field('email', 190),
        'whatsapp' => preg_replace('/\D/', '', field('whatsapp', 30)),
        'instagram' => trim(preg_replace('#^(https?://)?(www\.)?instagram\.com/#i', '', field('instagram', 100)), '@/ '),
        'hours' => field('hours', 200),
        'registeredOffice' => rtrim(field('registeredOffice', 300), '.'),
        'notify_email' => field('notify_email', 190),
    ];
    // wa.me needs the country code: 07700 900000 becomes 447700900000.
    $s['whatsapp'] = preg_replace('/^(0044|0)(?=\d{10}$)/', '44', $s['whatsapp']);
    foreach (['email', 'notify_email'] as $key) {
        if ($s[$key] !== '' && !filter_var($s[$key], FILTER_VALIDATE_EMAIL)) throw new DomainException('Enter an email address like name@example.co.uk.');
    }
    if ($s['phone'] !== '' && strlen(preg_replace('/\D/', '', $s['phone'])) < 10) throw new DomainException('Enter the full phone number.');
    if ($s['whatsapp'] !== '' && !preg_match('/^[1-9]\d{9,14}$/', $s['whatsapp'])) throw new DomainException('Enter the full WhatsApp number.');
    if ($s['instagram'] !== '' && !preg_match('/^[A-Za-z0-9._]{1,30}$/', $s['instagram'])) throw new DomainException('Enter only the Instagram name, such as detailcircuit.');
    foreach ($s as $name => $value) {
        query('INSERT INTO settings (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)', [$name, $value]);
    }
    go('?page=settings', 'Saved. The website shows the new details now.');
}

function save_account(string $do, int $id, array $admin): never
{
    if (!password_verify((string) ($_POST['current'] ?? ''), $admin['password_hash'])) {
        if (too_many_tries()) {
            $_SESSION = [];
            go('', 'Too many wrong passwords. Wait 15 minutes, then sign in again.', true);
        }
        note_failed_try();
        throw new DomainException('Your current password is not right.');
    }
    if ($do === 'remove') {
        if ($id === (int) $admin['id']) throw new DomainException('You cannot remove your own account.');
        query('DELETE FROM admins WHERE id = ?', [$id]);
        go('?page=account', 'Admin removed.');
    }
    $password = (string) ($_POST['password'] ?? '');
    check_password($password, (string) ($_POST['again'] ?? ''));
    $hash = password_hash($password, PASSWORD_DEFAULT);
    if ($do === 'add') {
        $email = strtolower(field('email', 190));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) throw new DomainException('Enter an email address.');
        if (query('SELECT 1 FROM admins WHERE email = ?', [$email])->fetchColumn()) throw new DomainException('That person is already an admin.');
        query('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [$email, $hash]);
        go('?page=account', 'Admin added.');
    }
    query('UPDATE admins SET password_hash = ? WHERE id = ?', [$hash, $admin['id']]);
    sign_in(['id' => $admin['id'], 'password_hash' => $hash]);
    go('?page=account', 'Password changed. Other devices are signed out.');
}
