<?php
// Current prices, extras, contact details, photos and reviews for the public site.
declare(strict_types=1);
require __DIR__ . '/lib/app.php';

try {
    $settings = settings();
    $contact = [];
    foreach (['phone', 'email', 'whatsapp', 'instagram', 'hours', 'registeredOffice'] as $key) {
        $contact[$key] = ($settings[$key] ?? '') === '' ? null : $settings[$key];
    }

    $prices = [];
    foreach (query("SELECT * FROM services WHERE kind = 'package' ORDER BY sort") as $s) {
        $prices[$s['id']] = $s['price_small'] === null ? null : [
            'small' => $s['price_small'], 'medium' => $s['price_medium'], 'large' => $s['price_large'], 'xl' => $s['price_xl'],
        ];
    }

    $extras = array_map(fn($e) => [
        'id' => $e['id'],
        'name' => $e['name'],
        'group' => $e['category'],
        'price' => $e['price_from'] === null ? null : [$e['price_from'], $e['price_to']],
        'coating' => (bool) $e['coating'],
        'hidden' => !$e['visible'],
    ], query('SELECT * FROM extras ORDER BY sort, name')->fetchAll());

    $gallery = array_map(
        fn($g) => ['title' => $g['title'], 'alt' => $g['alt'], 'before' => "/uploads/{$g['before_image']}", 'after' => "/uploads/{$g['after_image']}"],
        query('SELECT * FROM gallery WHERE visible = 1 ORDER BY id DESC')->fetchAll(),
    );
    $reviews = query('SELECT name, vehicle, body AS text, source FROM reviews WHERE visible = 1 ORDER BY id DESC')->fetchAll();

    send_json(compact('contact', 'prices', 'extras', 'gallery', 'reviews'));
} catch (Throwable $e) {
    error_log('Detail Circuit site data: ' . $e->getMessage());
    send_json(['error' => 'Site data is not available.'], 503);
}
