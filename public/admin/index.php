<?php
// Admin panel. Every request comes through here: security first, then one view.
declare(strict_types=1);
require __DIR__ . '/../api/lib/app.php';
require __DIR__ . '/../api/lib/content.php';
require __DIR__ . '/helpers.php';

/** The menu: heading, then page => name. */
const MENU = [
    '' => ['dashboard' => 'Dashboard', 'enquiries' => 'Enquiries'],
    'Prices' => ['services' => 'Services', 'extras' => 'Extras'],
    'Website' => ['content' => 'Text', 'photos' => 'Photos', 'faqs' => 'Questions', 'gallery' => 'Before and after', 'reviews' => 'Reviews'],
    'Business' => ['settings' => 'Contact details', 'account' => 'Admins'],
];
define('PAGES', array_merge(...array_values(MENU)));
const STATUSES = ['new' => 'New', 'contacted' => 'Contacted', 'booked' => 'Booked', 'completed' => 'Completed', 'cancelled' => 'Cancelled'];
const IDLE_SECONDS = 7200;
const MIN_PASSWORD = 12;

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; img-src 'self' blob:; script-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");

$https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
ini_set('session.use_strict_mode', '1');
ini_set('session.gc_maxlifetime', (string) IDLE_SECONDS);
session_name('dc_admin');
session_set_cookie_params(['path' => '/admin/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => $https]);
session_start();

function h(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf(): string
{
    $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
    return '<input type="hidden" name="csrf" value="' . $_SESSION['csrf'] . '">';
}

function go(string $query, string $message = '', bool $bad = false): never
{
    if ($message !== '') $_SESSION['flash'] = [$message, $bad];
    header("Location: /admin/$query", true, 303);
    exit;
}

/** One trimmed form value, cut to the size of its database column. */
function field(string $name, int $max = 200): string
{
    $value = $_POST[$name] ?? '';
    return is_string($value) ? mb_substr(trim(str_replace(["\r\n", "\r"], "\n", mb_scrub($value, 'UTF-8'))), 0, $max) : '';
}

/** A whole number of pounds, null when empty, or an error message for anything else. */
function pounds(mixed $value, string $label): ?int
{
    $value = is_string($value) ? trim(str_replace(['£', ','], '', $value)) : '';
    if ($value === '') return null;
    if (!ctype_digit($value) || (int) $value < 1 || (int) $value > 100000) throw new DomainException("$label: enter whole pounds, such as 52.");
    return (int) $value;
}

function when(string $utc, string $format = 'j M Y, H:i'): string
{
    return (new DateTimeImmutable($utc, new DateTimeZone('UTC')))->setTimezone(new DateTimeZone('Europe/London'))->format($format);
}

function check_password(string $password, string $again): void
{
    if (mb_strlen($password) < MIN_PASSWORD) throw new DomainException('Use a password of at least ' . MIN_PASSWORD . ' characters.');
    if (strlen($password) > 72) throw new DomainException('That password is too long. Use 72 characters or fewer.');
    if ($password !== $again) throw new DomainException('The two passwords are different.');
}

function sign_in(array $admin): void
{
    session_regenerate_id(true);
    // The hash is kept so a password change signs every other device out.
    $_SESSION = ['admin' => (int) $admin['id'], 'key' => hash('sha256', $admin['password_hash']), 'seen' => time()];
}

function too_many_tries(): bool
{
    return query('SELECT COUNT(*) FROM login_attempts WHERE ip_hash = ? AND attempted_at > UTC_TIMESTAMP() - INTERVAL 15 MINUTE', [ip_hash()])->fetchColumn() >= 6;
}

function note_failed_try(): void
{
    query('INSERT INTO login_attempts (ip_hash) VALUES (?)', [ip_hash()]);
    query('DELETE FROM login_attempts WHERE attempted_at < UTC_TIMESTAMP() - INTERVAL 1 DAY');
}

/** Every enquiry as a spreadsheet file. */
function export_enquiries(): never
{
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="enquiries-' . date('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    // A leading quote stops a spreadsheet from running a customer's text as a formula.
    $row = fn(array $cells) => fputcsv($out, array_map(fn($c) => preg_match('/^[=+\-@\t\r]/', (string) $c) ? "'$c" : $c, $cells), ',', '"', '');
    $row(['Received', 'Status', 'Name', 'Phone', 'Email', 'Vehicle', 'Size', 'Address', 'Service', 'Extras', 'Guide price', 'To be priced', 'Preferred date', 'Customer notes', 'Your notes']);
    foreach (query('SELECT * FROM enquiries ORDER BY id DESC') as $e) {
        $row([when($e['created_at'], 'Y-m-d H:i'), STATUSES[$e['status']], $e['name'], $e['phone'], $e['email'], $e['vehicle'], $e['vehicle_size'], $e['address'], $e['service'], $e['extras'], $e['guide_price'], $e['to_price'], $e['preferred_date'], $e['notes'], $e['admin_notes']]);
    }
    exit;
}

/** Runs a view and wraps it in the page frame. */
function render(string $view, string $title, array $data = []): never
{
    $flash = $_SESSION['flash'] ?? null;
    unset($_SESSION['flash']);
    ['admin' => $admin, 'page' => $page] = $data;
    // In its own function, so a view's variables cannot change the frame around it.
    $content = (function () use ($view, $admin, $page): string {
        ob_start();
        require __DIR__ . "/views/$view.php";
        return ob_get_clean();
    })();
    require __DIR__ . '/views/layout.php';
    exit;
}

try {
    $post = $_SERVER['REQUEST_METHOD'] === 'POST';
    if ($post && !hash_equals($_SESSION['csrf'] ?? '', is_string($_POST['csrf'] ?? null) ? $_POST['csrf'] : '-')) {
        go('', 'That page had expired. Please try again.', true);
    }

    $admin = null;
    if (isset($_SESSION['admin'])) {
        $row = query('SELECT * FROM admins WHERE id = ?', [$_SESSION['admin']])->fetch();
        if ($row && time() - $_SESSION['seen'] < IDLE_SECONDS && hash_equals($_SESSION['key'], hash('sha256', $row['password_hash']))) {
            $admin = $row;
            $_SESSION['seen'] = time();
        } else {
            $_SESSION = [];
            if ($post) go('', 'You were signed out. Please sign in again.', true);
        }
    }

    if (!$admin) {
        $setup = !query('SELECT 1 FROM admins LIMIT 1')->fetchColumn();
        if ($post) {
            if (too_many_tries()) go('', 'Too many tries. Wait 15 minutes, then try again.', true);
            $email = strtolower(field('email', 190));
            $password = is_string($_POST['password'] ?? null) ? $_POST['password'] : '';
            if ($setup) {
                $key = (string) (config()['setup_key'] ?? '');
                if (strlen($key) < 16 || !hash_equals($key, field('setup_key'))) {
                    note_failed_try();
                    go('', 'That setup key does not match detail-circuit-config.php. It must be 16 characters or more.', true);
                }
                if (!filter_var($email, FILTER_VALIDATE_EMAIL)) go('', 'Enter an email address.', true);
                check_password($password, (string) ($_POST['again'] ?? ''));
                query('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [$email, password_hash($password, PASSWORD_DEFAULT)]);
                sign_in(query('SELECT * FROM admins WHERE email = ?', [$email])->fetch());
                go('?page=settings', 'Your admin account is ready. Start by adding the contact details.');
            }
            $row = query('SELECT * FROM admins WHERE email = ?', [$email])->fetch();
            // Checks a hash either way, so timing does not reveal which emails exist.
            static $none = '$2y$12$WROM.YUzbXVepVBoPqifgegBveyas9PmNY0E4JaRzVSo3r58YhqQO';
            if (!password_verify($password, $row['password_hash'] ?? $none) || !$row) {
                note_failed_try();
                go('', 'That email and password do not match.', true);
            }
            query('DELETE FROM login_attempts WHERE ip_hash = ?', [ip_hash()]);
            sign_in($row);
            go('');
        }
        render($setup ? 'setup' : 'login', $setup ? 'Create the first admin' : 'Sign in', ['admin' => null, 'page' => '']);
    }

    if ($post && isset($_POST['sign_out'])) {
        $_SESSION = [];
        session_regenerate_id(true);
        go('', 'You are signed out.');
    }

    $page = is_string($_GET['page'] ?? null) && isset(PAGES[$_GET['page']]) ? $_GET['page'] : 'dashboard';
    // Databases made before this table existed get it here, once per sign-in.
    if (empty($_SESSION['ready'])) {
        make_content_table();
        $_SESSION['ready'] = true;
    }
    if ($post) {
        require __DIR__ . '/actions.php';
        save($page, $admin);
    }
    if ($page === 'enquiries' && isset($_GET['export'])) export_enquiries();
    render($page, PAGES[$page], compact('admin', 'page'));
} catch (DomainException $e) {
    // A mistake in what was typed: say so, and go back to the same page.
    $back = is_string($_GET['page'] ?? null) && isset(PAGES[$_GET['page']]) ? '?page=' . $_GET['page'] : '';
    // The service form is long, so what was typed comes back with it.
    if ($back === '?page=services') {
        $_SESSION['old'] = $_POST;
        $back .= '&id=' . rawurlencode(field('id', 40) ?: 'new');
    }
    go($back, $e->getMessage(), true);
} catch (Throwable $e) {
    error_log('Detail Circuit admin: ' . $e);
    while (ob_get_level()) ob_end_clean();
    http_response_code(503);
    $missing = $e instanceof PDOException && $e->getCode() === '42S02';
    $reason = match (true) {
        str_contains($e->getMessage(), 'config.php was not found') => 'The settings file, detail-circuit-config.php, is missing.',
        $missing => 'The database is empty. Import 2-database.sql in phpMyAdmin.',
        $e instanceof PDOException && !isset($admin) => 'The database did not answer. Check the details in detail-circuit-config.php.',
        default => 'Something went wrong, and nothing was saved. The details are in the host\'s PHP error log.',
    };
    echo '<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Admin</title><link rel="stylesheet" href="/admin/admin.css"><body class="welcome"><main><div class="card"><h1>The admin panel is not available</h1><p>' . h($reason) . '</p></div></main></body></html>';
}
