<?php
// Small building blocks shared by the admin views.
declare(strict_types=1);

const FAQ_LISTS = ['faqs' => 'Questions page', 'faqs.ceramic' => 'Ceramic coating page'];
const FAQ_GROUPS = ['booking' => 'Prices and booking', 'care' => 'Paint and protection'];
const ICONS = [
    'dashboard' => 'M4 13h7V4H4zM13 20h7v-9h-7zM4 20h7v-4H4zM13 8h7V4h-7z',
    'enquiries' => 'M3 6h18v12H3zM3 7l9 7 9-7',
    'services' => 'M4 15v-2l2-5h12l2 5v5h-3v-2H7v2H4zM7 12h10',
    'extras' => 'M12 5v14M5 12h14',
    'content' => 'M5 5h14M12 5v14M9 19h6',
    'photos' => 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01',
    'faqs' => 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7M12 17h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    'gallery' => 'M12 4v16M4 6h16v12H4zM8 10l-2 2 2 2M16 10l2 2-2 2',
    'reviews' => 'M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.700l5.600-.7z',
    'settings' => 'M6 4h4l1.500 4-2 1.500a11 11 0 0 0 5 5l1.500-2 4 1.500v4a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2z',
    'account' => 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-5.500 8-5.500s7 1.500 8 5.500',
    'site' => 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    'out' => 'M10 4H4v16h6M15 8l4 4-4 4M19 12H9',
    'menu' => 'M4 7h16M4 12h16M4 17h16',
    'check' => 'M5 12.500l4.500 4.500L19 7.500',
    'up' => 'M12 19V5M6 11l6-6 6 6',
    'down' => 'M12 5v14M6 13l6 6 6-6',
];

function icon(string $name): string
{
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' . ICONS[$name] . '"/></svg>';
}

/** The start of a form: where it goes, the security token and any hidden values. */
function form_open(string $page, array $hidden = [], string $class = '', bool $files = false): string
{
    $html = '<form method="post" action="/admin/?page=' . h($page) . '" class="' . $class . '"' . ($files ? ' enctype="multipart/form-data"' : '') . '>' . csrf();
    foreach ($hidden as $name => $value) $html .= '<input type="hidden" name="' . h($name) . '" value="' . h($value) . '">';
    return $html;
}

function text_input(string $label, string $name, ?string $value, string $hint = '', int $max = 300, string $more = ''): string
{
    return '<label>' . h($label) . ($hint ? ' <small>' . h($hint) . '</small>' : '') . '<input name="' . h($name) . '" value="' . h($value) . '" maxlength="' . $max . '" ' . $more . '></label>';
}

function text_area(string $label, string $name, string|array|null $value, string $hint = '', int $rows = 3): string
{
    $value = is_array($value) ? implode("\n", $value) : (string) $value;
    $rows = max($rows, min(14, substr_count($value, "\n") + (int) ceil(mb_strlen($value) / 95) + 1));
    return '<label class="wide">' . h($label) . ($hint ? ' <small>' . h($hint) . '</small>' : '') . '<textarea name="' . h($name) . '" rows="' . $rows . '" maxlength="6000">' . h($value) . '</textarea></label>';
}

/** Question and answer boxes, with buttons to add, remove and move them. $groups adds a "Shown under" choice. */
function faq_editor(array $faqs, array $groups = []): string
{
    $row = function (array $f) use ($groups): string {
        $options = '';
        foreach ($groups as $key => $label) $options .= '<option value="' . $key . '"' . (($f['group'] ?? '') === $key ? ' selected' : '') . '>' . h($label) . '</option>';
        return '<fieldset class="faq" data-row><legend class="sr">Question</legend>'
            . '<label>Question<input name="faq_q[]" value="' . h($f['q'] ?? '') . '" maxlength="300"></label>'
            . '<label>Answer<textarea name="faq_a[]" rows="3" maxlength="2000">' . h($f['a'] ?? '') . '</textarea></label>'
            . '<div class="row">' . ($groups ? '<label class="inline">Shown under <select name="faq_group[]">' . $options . '</select></label>' : '')
            . '<span class="tools"><button type="button" class="tool" data-move="-1" aria-label="Move up">' . icon('up') . '</button><button type="button" class="tool" data-move="1" aria-label="Move down">' . icon('down') . '</button><button type="button" class="tool danger" data-remove>Remove</button></span></div></fieldset>';
    };
    return '<div data-rows>' . implode('', array_map($row, $faqs)) . '<template>' . $row([]) . '</template></div><button type="button" class="quiet" data-add>Add a question</button>';
}

function service_url(string $id): string
{
    $slug = editable()['services'][$id]['slug'] ?? null;
    return $slug ? "/services/$slug/" : '/services/more/?service=' . rawurlencode($id);
}

/** One service with its original details and saved changes put together. */
function service_details(array $row, array $saved): array
{
    $blank = ['label' => $row['name'], 'tag' => '', 'h1' => $row['name'], 'intro' => '', 'suits' => '', 'more' => '', 'summary' => '', 'description' => '',
        'image' => '/images/photo/studio-front.webp', 'alt' => '', 'panel' => '', 'points' => [], 'exterior' => [], 'interior' => [], 'covers' => [], 'extras' => [], 'faqs' => []];
    $details = [...$blank, ...(editable()['services'][$row['id']] ?? [])];
    foreach (array_keys($blank) as $key) $details[$key] = $saved["service.{$row['id']}.$key"] ?? $details[$key];
    $details['hidden'] = !empty($saved["service.{$row['id']}.hidden"]);
    $details['own'] = !isset(editable()['services'][$row['id']]);
    return $details;
}

function price_line(array $row): string
{
    return $row['price_small'] === null ? 'On request' : 'From £' . number_format((int) $row['price_small']);
}

/** A number wa.me understands: 07700 900000 becomes 447700900000. */
function whatsapp_number(string $phone): string
{
    return preg_replace('/^(0044|0)(?=\d{10}$)/', '44', preg_replace('/\D/', '', $phone));
}
