<?php $list = query('SELECT * FROM reviews ORDER BY id DESC')->fetchAll() ?>
<p class="hint lead">Only add real reviews, with the customer's permission. The section appears on the home page once there is at least one.</p>
<form method="post" action="/admin/?page=reviews" class="card grid">
  <?= csrf() ?>
  <h2 class="wide">Add a review</h2>
  <label>Customer name <input name="name" maxlength="100" required></label>
  <label>Vehicle <small>Optional</small><input name="vehicle" maxlength="120"></label>
  <label>Where it was posted <small>Optional, such as Google</small><input name="source" maxlength="100"></label>
  <label class="wide">Review <textarea name="body" rows="4" maxlength="2000" required></textarea></label>
  <label class="wide check"><input type="checkbox" name="genuine" value="1" required> This is a real review, and the customer agrees to it being shown</label>
  <button>Add review</button>
</form>
<div class="tiles">
<?php foreach ($list as $r): ?>
  <article class="card">
    <blockquote><?= nl2br(h($r['body'])) ?></blockquote>
    <h3><?= h(implode(', ', array_filter([$r['name'], $r['vehicle'], $r['source']]))) ?></h3>
    <p><?= $r['visible'] ? 'Shown on the website' : 'Hidden' ?></p>
    <?php $item = $r; $what = 'review'; require __DIR__ . '/item-actions.php' ?>
  </article>
<?php endforeach ?>
</div>
