<?php $extras = query('SELECT * FROM extras ORDER BY category, sort, name')->fetchAll() ?>
<p class="hint lead">Whole pounds. For a price range, fill in both boxes. For one fixed price, fill in only the first. Leave both empty for "price on request".</p>
<?= form_open('extras', [], 'editor') ?>
  <?php foreach (['exterior' => 'Exterior', 'interior' => 'Interior'] as $category => $title): ?>
  <h2 class="group"><?= $title ?></h2>
  <div class="card scroll">
    <table class="prices">
      <thead><tr><th>Extra</th><th>From</th><th>To</th><th>Show</th></tr></thead>
      <tbody><?php foreach ($extras as $e): if ($e['category'] !== $category) continue; $to = $e['price_to'] === $e['price_from'] ? null : $e['price_to']; $n = "extra[{$e['id']}]"; ?>
        <tr>
          <td data-label="Name"><input name="<?= h($n) ?>[name]" value="<?= h($e['name']) ?>" maxlength="150" aria-label="Name" required></td>
          <td data-label="From"><span class="money"><input name="<?= h($n) ?>[from]" value="<?= h($e['price_from']) ?>" inputmode="numeric" maxlength="7" aria-label="<?= h($e['name']) ?>, from"></span></td>
          <td data-label="To"><span class="money"><input name="<?= h($n) ?>[to]" value="<?= h($to) ?>" inputmode="numeric" maxlength="7" aria-label="<?= h($e['name']) ?>, to"></span></td>
          <td data-label="Show"><label class="switch"><input type="checkbox" name="<?= h($n) ?>[visible]" value="1" aria-label="Show <?= h($e['name']) ?>"<?= $e['visible'] ? ' checked' : '' ?>><span></span></label></td>
        </tr>
      <?php endforeach ?></tbody>
    </table>
  </div>
  <?php endforeach ?>
  <div class="save"><button>Save extras</button></div>
</form>
<h2 class="group">Add an extra</h2>
<?= form_open('extras', [], 'card grid') ?>
  <label class="wide">Name <input name="name" maxlength="150" required></label>
  <label>Part of car <select name="category"><option value="exterior">Exterior</option><option value="interior">Interior</option></select></label>
  <label>From <span class="money"><input name="from" inputmode="numeric" maxlength="7"></span></label>
  <label>To <span class="money"><input name="to" inputmode="numeric" maxlength="7"></span></label>
  <button name="do" value="add">Add extra</button>
</form>
