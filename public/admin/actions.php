<?php
// Everything the admin panel can change. index.php has already checked the sign-in and the form token.
declare(strict_types=1);

function save(string $page, array $admin): never
{
    $do = field('do', 20);
    $id = (int) ($_POST['id'] ?? 0);
    match ($page) {
        'dashboard' => go(''),
        'enquiries' => save_enquiry($do, $id),
        'services' => save_service($do),
        'extras' => $do === 'add' ? add_extra() : save_extras(),
        'content' => save_texts(),
        'photos' => save_photo($do),
        'faqs' => save_faqs($do),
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
        go('?page=enquiries', 'Enquiry deleted.');
    }
    $status = field('status', 20);
    if (!isset(STATUSES[$status])) throw new DomainException('Choose a status.');
    query('UPDATE enquiries SET status = ?, admin_notes = ? WHERE id = ?', [$status, field('admin_notes', 5000), $id]);
    go("?page=enquiries&id=$id", 'Saved.');
}

/** The four package prices from the form: all filled in, or all null for "price on request". */
function package_prices(): array
{
    $p = array_map(fn($size) => pounds($_POST["price_$size"] ?? '', SIZES[$size] . ' price'), ['small', 'medium', 'large', 'xl']);
    if (!in_array(count(array_filter($p, 'is_null')), [0, 4], true)) throw new DomainException('Fill in all four prices, or leave all four empty for "price on request".');
    return $p;
}

function posted_list(string $name): array
{
    return is_array($_POST[$name] ?? null) ? array_values(array_filter($_POST[$name], 'is_string')) : [];
}

/** One item per line, without blank lines. */
function posted_lines(string $value): array
{
    return array_slice(array_values(array_filter(array_map('trim', explode("\n", $value)), fn($x) => $x !== '')), 0, 40);
}

function posted_faqs(array $groups = []): array
{
    $clean = fn($x, $max) => is_string($x) ? mb_substr(trim(str_replace("\r\n", "\n", mb_scrub($x, 'UTF-8'))), 0, $max) : '';
    $faqs = [];
    foreach (array_slice((array) ($_POST['faq_q'] ?? []), 0, 40, true) as $i => $q) {
        $q = $clean($q, 300);
        $a = $clean($_POST['faq_a'][$i] ?? '', 2000);
        if ($q === '' && $a === '') continue;
        if ($q === '' || $a === '') throw new DomainException('Every question needs an answer. Fill in both, or remove it.');
        $group = $_POST['faq_group'][$i] ?? '';
        $faqs[] = [...($groups ? ['group' => isset($groups[$group]) ? $group : array_key_first($groups)] : []), 'q' => $q, 'a' => $a];
    }
    return $faqs;
}

/** Deletes a photo that was uploaded here. Never touches the website's own pictures. */
function drop_upload(mixed $path): void
{
    if (is_string($path) && str_starts_with($path, '/uploads/')) @unlink(WEB_ROOT . '/uploads/' . basename($path));
}

function save_service(string $do): never
{
    $id = field('id', 40);
    $row = $id === '' ? null : query('SELECT * FROM services WHERE id = ?', [$id])->fetch();
    if ($id !== '' && !$row) go('?page=services', 'That service was not found.', true);
    $original = editable()['services'][$id] ?? null;
    $saved = contents();

    if ($row && $do === 'toggle') {
        save_content("service.$id.hidden", empty($saved["service.$id.hidden"]) ? true : null);
        go('?page=services', empty($saved["service.$id.hidden"]) ? "{$row['name']} is hidden from the website." : "{$row['name']} is on the website again.");
    }
    if ($row && ($do === 'up' || $do === 'down')) {
        $ids = query('SELECT id FROM services WHERE kind = ? ORDER BY sort, id', [$row['kind']])->fetchAll(PDO::FETCH_COLUMN);
        $at = array_search($id, $ids, true);
        $to = $at + ($do === 'up' ? -1 : 1);
        if (isset($ids[$to])) {
            [$ids[$at], $ids[$to]] = [$ids[$to], $ids[$at]];
            $start = $row['kind'] === 'package' ? 0 : 1000;
            foreach ($ids as $i => $one) query('UPDATE services SET sort = ? WHERE id = ?', [$start + $i + 1, $one]);
        }
        go('?page=services');
    }
    if ($row && $do === 'delete') {
        if ($original) throw new DomainException('This service is part of the website, so it can be hidden but not deleted.');
        drop_upload($saved["service.$id.image"] ?? null);
        query('DELETE FROM content WHERE name LIKE ?', ['service.' . addcslashes($id, '%_\\') . '.%']);
        query('DELETE FROM services WHERE id = ?', [$id]);
        go('?page=services', "{$row['name']} deleted.");
    }

    // Everything is checked before anything is saved.
    $name = field('name', 150);
    if ($name === '') throw new DomainException('Enter a name for the service.');
    $kind = $row['kind'] ?? (field('kind', 20) === 'specialist' ? 'specialist' : 'package');
    $prices = $kind === 'package' ? package_prices() : [null, null, null, null];
    $extras = query('SELECT id FROM extras')->fetchAll(PDO::FETCH_COLUMN);
    $covers = $kind === 'package' ? array_values(array_intersect($extras, posted_list('included'))) : [];

    $values = ['label' => field('label', 80)];
    foreach (['tag' => 60, 'h1' => 150, 'summary' => 300, 'intro' => 600, 'description' => 3000, 'more' => 3000, 'suits' => 300] as $key => $max) $values[$key] = field($key, $max);
    foreach (['points', 'exterior', 'interior', 'covers'] as $key) $values[$key] = posted_lines(field($key, 6000));
    if (!$original && $values['summary'] === '') throw new DomainException('Write a short summary, so customers know what the service is.');
    $faqs = posted_faqs();
    $offered = array_values(array_intersect($extras, posted_list('offered')));
    $panel = in_array(field('panel', 20), ['enhance', 'protect', 'maintain', 'restore'], true) ? field('panel', 20) : null;
    $photo = ($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE ? null : '/uploads/' . store_photo('image', 'Photo');

    db()->beginTransaction();
    try {
        if (!$row) {
            $base = trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($name)), '-') ?: 'service';
            $id = $base = trim(substr($base, 0, 34), '-');
            for ($n = 2; isset(editable()['services'][$id]) || query('SELECT 1 FROM services WHERE id = ?', [$id])->fetchColumn(); $n++) $id = "$base-$n";
            query('INSERT INTO services (id, kind, name, covers, sort) SELECT ?, ?, ?, ?, COALESCE(MAX(sort), 0) + 1 FROM services', [$id, $kind, $name, '[]']);
        }
        query('UPDATE services SET name = ?, price_small = ?, price_medium = ?, price_large = ?, price_xl = ?, covers = ? WHERE id = ?', [$name, ...$prices, json_encode($covers), $id]);

        // Empty, or the same as the original: nothing to store.
        foreach ($values as $key => $value) {
            save_content("service.$id.$key", $value === '' || $value === [] || $value === ($original[$key] ?? null) ? null : $value);
        }
        $same = $original && !array_diff($offered, $original['extras']) && !array_diff($original['extras'], $offered);
        if ($kind === 'package') save_content("service.$id.extras", $same ? null : $offered);
        save_content("service.$id.faqs", $faqs === ($original['faqs'] ?? []) ? null : $faqs);
        save_content("service.$id.panel", $panel);
        save_content("service.$id.hidden", isset($_POST['visible']) ? null : true);
        $old = $saved["service.$id.image"] ?? null;
        $image = $photo ?? (isset($_POST['image_reset']) ? null : $old);
        save_content("service.$id.image", $image);
        save_content("service.$id.alt", $image ? field('alt', 200) : null);
        db()->commit();
    } catch (Throwable $e) {
        db()->rollBack();
        drop_upload($photo);
        throw $e;
    }
    if ($old !== $image) drop_upload($old);
    go('?page=services&id=' . rawurlencode($id), $row ? 'Saved. The website shows the changes now.' : "$name added. It is on the website and in the quote form now.");
}

function save_texts(): never
{
    $group = array_column(editable()['groups'], null, 'id')[field('group', 20)] ?? null;
    if (!$group) throw new DomainException('Choose a page to edit.');
    $posted = is_array($_POST['v'] ?? null) ? $_POST['v'] : [];
    foreach ($group['sections'] as $section) {
        foreach ($section['fields'] as $f) {
            $value = $posted[$f['key']] ?? null;
            if ($f['type'] === 'photo' || !is_string($value)) continue;
            $value = mb_substr(trim(str_replace(["\r\n", "\r"], "\n", mb_scrub($value, 'UTF-8'))), 0, $f['type'] === 'line' ? 300 : 6000);
            if ($f['type'] === 'list') $value = posted_lines($value);
            save_content($f['key'], $value === '' || $value === [] || $value === $f['value'] ? null : $value);
        }
    }
    go("?page=content&group={$group['id']}", 'Saved. The website shows the new text now.');
}

function save_photo(string $do): never
{
    $key = field('key', 80);
    $known = false;
    foreach (editable()['groups'] as $g) foreach ($g['sections'] as $s) foreach ($s['fields'] as $f) $known = $known || ($f['type'] === 'photo' && $f['key'] === $key);
    if (!$known) throw new DomainException('Choose a photo to change.');
    $old = contents()[$key] ?? null;
    if ($do === 'reset') {
        save_content($key, null);
        save_content("$key.alt", null);
        drop_upload($old);
        go('?page=photos', 'The original photo is back.');
    }
    $new = '/uploads/' . store_photo('photo', 'Photo');
    save_content($key, $new);
    save_content("$key.alt", field('alt', 200));
    drop_upload($old);
    go('?page=photos', 'Photo changed. The website shows it now.');
}

function save_faqs(string $do): never
{
    $key = field('key', 20);
    if (!isset(FAQ_LISTS[$key])) throw new DomainException('Choose a list of questions.');
    if ($do === 'reset') {
        save_content($key, null);
        go("?page=faqs&list=$key", 'The original questions are back.');
    }
    $faqs = posted_faqs($key === 'faqs' ? FAQ_GROUPS : []);
    if (!$faqs) throw new DomainException('Keep at least one question.');
    save_content($key, $faqs === editable()['faqs'][$key] ? null : $faqs);
    go("?page=faqs&list=$key", 'Saved. The website shows the new questions now.');
}

function save_extras(): never
{
    $extras = is_array($_POST['extra'] ?? null) ? $_POST['extra'] : [];
    db()->beginTransaction();
    try {
        foreach (query('SELECT id, name FROM extras')->fetchAll() as $e) {
            if (!is_array($row = $extras[$e['id']] ?? null)) continue;
            [$from, $to] = extra_prices($row, $e['name']);
            $name = is_string($row['name'] ?? null) ? mb_substr(trim(mb_scrub($row['name'], 'UTF-8')), 0, 150) : '';
            query('UPDATE extras SET name = ?, price_from = ?, price_to = ?, visible = ? WHERE id = ?', [$name ?: $e['name'], $from, $to, isset($row['visible']) ? 1 : 0, $e['id']]);
        }
        db()->commit();
    } catch (Throwable $e) {
        db()->rollBack();
        throw $e;
    }
    go('?page=extras', 'Extras saved. The website shows them now.');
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
    go('?page=extras', "$name added. The website shows it now.");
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
    $s['whatsapp'] = whatsapp_number($s['whatsapp']);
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
