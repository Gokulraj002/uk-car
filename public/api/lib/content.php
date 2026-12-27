<?php
// Website text, photos and service details changed in the admin panel. Only changes are stored:
// anything missing here uses the original, which the website already contains.
declare(strict_types=1);

/** The originals, made during the build from src/content. */
function editable(): array
{
    static $data = null;
    return $data ??= json_decode((string) file_get_contents(__DIR__ . '/editable.json'), true, 32, JSON_THROW_ON_ERROR);
}

/** Every saved change, by name. Empty on a database made before this table existed. */
function contents(): array
{
    try {
        $rows = query('SELECT name, value FROM content')->fetchAll(PDO::FETCH_KEY_PAIR);
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') throw $e;
        return [];
    }
    return array_map(fn($json) => json_decode($json, true), $rows);
}

/** Saves one change. Null removes it, which brings the original back. */
function save_content(string $name, mixed $value): void
{
    if ($value === null) {
        query('DELETE FROM content WHERE name = ?', [$name]);
        return;
    }
    query(
        'INSERT INTO content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)',
        [$name, json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR)],
    );
}

function make_content_table(): void
{
    db()->exec('CREATE TABLE IF NOT EXISTS content (name VARCHAR(120) NOT NULL PRIMARY KEY, value MEDIUMTEXT NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
}
