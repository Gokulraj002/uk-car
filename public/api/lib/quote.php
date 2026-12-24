<?php
// The same sums as src/lib/quote.js, worked out again here so a visitor cannot send us a made-up price.
declare(strict_types=1);

function money(int $n): string
{
    return '£' . number_format($n);
}

function price_range(int $min, int $max): string
{
    return $min === $max ? money($min) : money($min) . ' to ' . money($max);
}

/** Years of a paint coating id such as ceramic-3, or 0. */
function coating_years(string $id): int
{
    return preg_match('/^ceramic-(\d)$/', $id, $m) ? (int) $m[1] : 0;
}

function included_years(array $covers): int
{
    return max([0, ...array_map('coating_years', $covers)]);
}

function is_covered(array $covers, array $extra): bool
{
    return in_array($extra['id'], $covers, true)
        || ($extra['coating'] && included_years($covers) > coating_years($extra['id']));
}

/** @return array{price: string, open: string[], extras: string[]} */
function build_quote(array $service, string $size, array $picked): array
{
    $covers = json_decode($service['covers'], true) ?: [];
    $price = $size === 'van' ? null : $service["price_$size"];
    $min = $max = (int) $price;
    $open = $price === null ? [$service['name']] : [];
    $names = [];

    foreach ($picked as $extra) {
        if (is_covered($covers, $extra)) continue;
        $names[] = $extra['name'];
        $upgrade = $extra['coating'] && included_years($covers) > 0;
        if ($upgrade) $open[] = "Upgrade to {$extra['name']}";
        elseif ($extra['price_from'] === null) $open[] = $extra['name'];
        else {
            $min += $extra['price_from'];
            $max += $extra['price_to'];
        }
    }
    return ['price' => $max === 0 ? 'Price on request' : price_range($min, $max), 'open' => $open, 'extras' => $names];
}
