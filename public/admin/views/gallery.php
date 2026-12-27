<?php $list = query('SELECT * FROM gallery ORDER BY id DESC')->fetchAll() ?>
<p class="hint lead">Photos of your own work. The section appears on the home page once there is at least one pair.</p>
<form method="post" action="/admin/?page=gallery" enctype="multipart/form-data" class="card grid">
  <?= csrf() ?>
  <h2 class="wide">Add a pair</h2>
  <label>Title <small>Such as: BMW M3, paint enhancement</small><input name="title" maxlength="150" required></label>
  <label>Description <small>What the photo shows, for people who cannot see it</small><input name="alt" maxlength="200" required></label>
  <label>Before photo <input type="file" name="before" accept="image/jpeg,image/png,image/webp" required></label>
  <label>After photo <input type="file" name="after" accept="image/jpeg,image/png,image/webp" required></label>
  <p class="wide hint">JPG, PNG or WebP, up to <?= h(ini_get('upload_max_filesize')) ?> each. Take both from the same spot. Hide number plates first if the owner has not agreed to show them.</p>
  <button>Add photos</button>
</form>
<div class="tiles">
<?php foreach ($list as $g): ?>
  <article class="card">
    <div class="pair"><img src="/uploads/<?= h($g['before_image']) ?>" alt="Before: <?= h($g['alt']) ?>" loading="lazy"><img src="/uploads/<?= h($g['after_image']) ?>" alt="After: <?= h($g['alt']) ?>" loading="lazy"></div>
    <h3><?= h($g['title']) ?></h3>
    <p><?= $g['visible'] ? 'Shown on the website' : 'Hidden' ?></p>
    <?php $item = $g; $what = 'photos'; require __DIR__ . '/item-actions.php' ?>
  </article>
<?php endforeach ?>
</div>
