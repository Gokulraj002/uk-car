<?php
// Shared by the form handler, the site data feed and the admin panel.
declare(strict_types=1);

ini_set('display_errors', '0');
date_default_timezone_set('Europe/London');

const SIZES = ['small' => 'Small', 'medium' => 'Medium', 'large' => 'Large', 'xl' => 'Extra large', 'van' => 'Van'];
define('WEB_ROOT', dirname(__DIR__, 2));

function config(): array
{
    static $config = null;
    if ($config !== null) return $config;
    // Above the public folder first, where a browser can never reach it.
    foreach ([dirname(WEB_ROOT) . '/detail-circuit-config.php', WEB_ROOT . '/api/detail-circuit-config.php'] as $file) {
        if (is_file($file)) return $config = require $file;
    }
    throw new RuntimeException('detail-circuit-config.php was not found.');
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = config();
    $pdo = new PDO(
        sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['db_host'], $c['db_port'] ?? 3306, $c['db_name']),
        $c['db_user'],
        $c['db_pass'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_STRINGIFY_FETCHES => false,
        ],
    );
    $pdo->exec("SET time_zone = '+00:00', sql_mode = 'STRICT_TRANS_TABLES,NO_ENGINE_SUBSTITUTION'");
    return $pdo;
}

function query(string $sql, array $values = []): PDOStatement
{
    $statement = db()->prepare($sql);
    $statement->execute($values);
    return $statement;
}

function settings(): array
{
    return query('SELECT name, value FROM settings')->fetchAll(PDO::FETCH_KEY_PAIR);
}

/** Lets us count tries per visitor without storing anyone's IP address. */
function ip_hash(): string
{
    return hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', (string) config()['db_pass'] . 'detail-circuit');
}

function send_json(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    exit;
}
