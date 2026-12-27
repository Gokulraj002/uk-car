<?php
// Current services, prices, text, photos, extras, contact details and reviews for the public site.
declare(strict_types=1);
require __DIR__ . '/lib/app.php';
require __DIR__ . '/lib/content.php';

try {
    $settings = settings();
    $contact = [];
    foreach (['phone', 'email', 'whatsapp', 'instagram', 'hours', 'registeredOffice'] as $key) {
        $contact[$key] = ($settings[$key] ?? '') === '' ? null : $settings[$key];
    }

    $services = array_map(fn($s) => [
        'id' => $s['id'], 'kind' => $s['kind'], 'name' => $s['name'], 'covers' => json_decode($s['covers'], true) ?: [],
        'prices' => $s['price_small'] === null ? null : ['small' => $s['price_small'], 'medium' => $s['price_medium'], 'large' => $s['price_large'], 'xl' => $s['price_xl']],
    ], query('SELECT * FROM services ORDER BY sort, id')->fetchAll());
    $text = (object) contents();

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

    send_json(compact('contact', 'services', 'text', 'extras', 'gallery', 'reviews'));
} catch (Throwable $e) {
    error_log('Detail Circuit site data: ' . $e->getMessage());
    send_json(['error' => 'Site data is not available.'], 503);
}
