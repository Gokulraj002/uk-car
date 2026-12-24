<?php
$packages = query("SELECT * FROM services WHERE kind = 'package' ORDER BY sort")->fetchAll();
$extras = query('SELECT * FROM extras ORDER BY category, sort, name')->fetchAll();
$price = fn($name, $value, $label) => '<input inputmode="numeric" name="' . h($name) . '" value="' . h($value) . '" aria-label="' . h($label) . '" maxlength="7">';
?>
<p>Whole pounds only. Leave every price in a row empty to show "Price on request". Vans are always quoted individually.</p>
<form method="post" action="/admin/?page=prices">
  <?= csrf() ?>
  <h2>Packages</h2>
  <div class="card scroll">
    <table class="prices">
      <thead><tr><th>Package</th><th>Small £</th><th>Medium £</th><th>Large £</th><th>Extra large £</th></tr></thead>
      <tbody><?php foreach ($packages as $s): ?>
        <tr><th scope="row"><?= h($s['name']) ?></th><?php foreach (['small', 'medium', 'large', 'xl'] as $size): ?><td data-label="<?= SIZES[$size] ?> £"><?= $price("package[{$s['id']}][$size]", $s["price_$size"], "{$s['name']}, " . SIZES[$size]) ?></td><?php endforeach ?></tr>
      <?php endforeach ?></tbody>
    </table>
  </div>
  <h2>Extras</h2>
  <p>For a price range, fill in both boxes. For one fixed price, fill in only the first. Untick "Show" to hide an extra from customers.</p>
  <div class="card scroll">
    <table class="prices">
      <thead><tr><th>Extra</th><th>Part of car</th><th>From £</th><th>To £</th><th>Show</th></tr></thead>
      <tbody><?php foreach ($extras as $e): $to = $e['price_to'] === $e['price_from'] ? null : $e['price_to']; ?>
        <tr>
          <th scope="row"><?= h($e['name']) ?></th>
          <td data-label="Part of car"><?= ucfirst($e['category']) ?></td>
          <td data-label="From £"><?= $price("extra[{$e['id']}][from]", $e['price_from'], "{$e['name']}, from") ?></td>
          <td data-label="To £"><?= $price("extra[{$e['id']}][to]", $to, "{$e['name']}, to") ?></td>
          <td data-label="Show"><input type="checkbox" name="extra[<?= h($e['id']) ?>][visible]" value="1" aria-label="Show <?= h($e['name']) ?>"<?= $e['visible'] ? ' checked' : '' ?>></td>
        </tr>
      <?php endforeach ?></tbody>
    </table>
  </div>
  <p class="sticky"><button>Save all prices</button></p>
</form>
<h2>Add an extra</h2>
<form method="post" action="/admin/?page=prices" class="card grid">
  <?= csrf() ?>
  <label class="wide">Name <input name="name" maxlength="150" required></label>
  <label>Part of car <select name="category"><option value="exterior">Exterior</option><option value="interior">Interior</option></select></label>
  <label>From £ <input name="from" inputmode="numeric" maxlength="7"></label>
  <label>To £ <input name="to" inputmode="numeric" maxlength="7"></label>
  <button name="do" value="add">Add extra</button>
</form>
