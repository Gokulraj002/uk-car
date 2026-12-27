<?php
// Takes the quote form: checks it, saves it, then emails it.
declare(strict_types=1);
require __DIR__ . '/lib/app.php';
require __DIR__ . '/lib/quote.php';
require __DIR__ . '/lib/content.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    send_json(['ok' => false], 405);
}
// Other websites cannot send this content type without the browser asking us first.
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) send_json(['ok' => false], 415);

$raw = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($raw)) send_json(['ok' => false], 400);
// Honeypot: people never see this field, bots fill it in.
if (!empty($raw['website'])) send_json(['ok' => true]);

$text = function (string $key, int $max, bool $oneLine = true) use ($raw): string {
    $value = is_string($raw[$key] ?? null) ? mb_scrub($raw[$key], 'UTF-8') : '';
    $value = preg_replace($oneLine ? '/[\x00-\x1F\x7F]+/' : '/[\x00-\x08\x0B-\x1F\x7F]+/', ' ', $value);
    return mb_substr(trim($value), 0, $max);
};
$d = [
    'name' => $text('name', 100), 'phone' => $text('phone', 30), 'email' => $text('email', 200),
    'vehicle' => $text('vehicle', 120), 'address' => $text('address', 300), 'date' => $text('date', 10),
    'notes' => $text('notes', 2000, false), 'service' => $text('service', 40), 'size' => $text('size', 10),
];

try {
    $service = query('SELECT * FROM services WHERE id = ?', [$d['service']])->fetch();
    if ($service && !empty(contents()["service.{$service['id']}.hidden"])) $service = false;
    $digits = strlen(preg_replace('/\D/', '', $d['phone']));
    $date = $d['date'] === '' ? null : DateTimeImmutable::createFromFormat('!Y-m-d', $d['date']);

    $errors = [];
    if (!$service) $errors['service'] = 'Choose a service.';
    if (!isset(SIZES[$d['size']])) $errors['size'] = 'Choose a vehicle size.';
    if ($d['name'] === '') $errors['name'] = 'Enter your name.';
    if ($digits < 10 || $digits > 15) $errors['phone'] = 'Enter a phone number we can reach you on.';
    if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Enter an email address, like name@example.co.uk.';
    if ($d['vehicle'] === '') $errors['vehicle'] = "Enter your vehicle's make and model.";
    if ($d['address'] === '') $errors['address'] = 'Enter the address or postcode for the work.';
    if ($date === false || ($date && $date->format('Y-m-d') !== $d['date'])) $errors['date'] = 'Choose a date from the calendar.';
    if ($errors) send_json(['ok' => false, 'errors' => $errors], 422);

    $ip = ip_hash();
    $recent = query('SELECT COUNT(*) FROM enquiries WHERE ip_hash = ? AND created_at > UTC_TIMESTAMP() - INTERVAL 1 HOUR', [$ip])->fetchColumn();
    if ($recent >= 8) send_json(['ok' => false], 429);

    $wanted = is_array($raw['extras'] ?? null) ? $raw['extras'] : [];
    $picked = array_filter(query('SELECT * FROM extras WHERE visible = 1 ORDER BY sort, name')->fetchAll(), fn($e) => in_array($e['id'], $wanted, true));
    $quote = build_quote($service, $d['size'], $picked);
    $extras = implode(', ', $quote['extras']);
    $toPrice = implode(', ', $quote['open']);

    query(
        "INSERT INTO enquiries (name, phone, email, vehicle, vehicle_size, address, service, extras, guide_price, to_price, preferred_date, notes, admin_notes, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?)",
        [$d['name'], $d['phone'], $d['email'], $d['vehicle'], SIZES[$d['size']], $d['address'], $service['name'], $extras, $quote['price'], $toPrice, $date?->format('Y-m-d'), $d['notes'], $ip],
    );
    $id = (int) db()->lastInsertId();
} catch (Throwable $e) {
    error_log('Detail Circuit enquiry not saved: ' . $e->getMessage());
    send_json(['ok' => false], 503);
}

// Saved from here on, so the visitor sees success even if the email fails. The admin panel flags it.
try {
    $to = settings()['notify_email'] ?? '';
    if ($to !== '') {
        $body = implode("\n", array_filter([
            "Service: {$service['name']}",
            "Vehicle: {$d['vehicle']} (" . SIZES[$d['size']] . ')',
            'Extras: ' . ($extras ?: 'None'),
            "Guide price: {$quote['price']}",
            $toPrice ? "To be priced: $toPrice" : null,
            'Preferred date: ' . ($date ? $date->format('l j F Y') : 'Flexible'),
            "Where: {$d['address']}",
            '',
            "Name: {$d['name']}",
            "Phone: {$d['phone']}",
            "Email: {$d['email']}",
            $d['notes'] !== '' ? "\nNotes: {$d['notes']}" : null,
        ], fn($line) => $line !== null));
        $from = config()['mail_from'];
        $subject = mb_encode_mimeheader("Enquiry $id: {$service['name']}, {$d['name']}", 'UTF-8', 'B', "\r\n");
        $sent = mail($to, $subject, chunk_split(base64_encode($body)), [
            'From' => "Detail Circuit <$from>",
            'Reply-To' => $d['email'],
            'MIME-Version' => '1.0',
            'Content-Type' => 'text/plain; charset=utf-8',
            'Content-Transfer-Encoding' => 'base64',
        ], '-f' . $from);
        if ($sent) query('UPDATE enquiries SET emailed = 1 WHERE id = ?', [$id]);
    }
} catch (Throwable $e) {
    error_log("Detail Circuit enquiry $id saved but not emailed: " . $e->getMessage());
}
send_json(['ok' => true]);
