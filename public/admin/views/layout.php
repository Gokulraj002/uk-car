<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0b0c">
  <title><?= h($title) ?> | Detail Circuit admin</title>
  <link rel="icon" href="/favicon.ico">
  <?php $version = fn($file) => "/admin/$file?v=" . filemtime(__DIR__ . "/../$file") ?>
  <link rel="stylesheet" href="<?= $version('admin.css') ?>">
  <script src="<?= $version('admin.js') ?>" defer></script>
</head>
<?php if (!$admin): ?>
<body class="welcome">
  <main>
    <img src="/brand/logo.webp" alt="Detail Circuit" width="974" height="430">
    <div class="card">
      <h1><?= h($title) ?></h1>
      <?php if ($flash): ?><p class="flash<?= $flash[1] ? ' bad' : '' ?>" role="<?= $flash[1] ? 'alert' : 'status' ?>"><?= h($flash[0]) ?></p><?php endif ?>
      <?= $content ?>
    </div>
    <a href="/">Back to the website</a>
  </main>
</body>
<?php else: $new = (int) query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn(); ?>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <aside class="sidebar">
    <div class="bar">
      <a class="logo" href="/admin/"><img src="/brand/logo.webp" alt="Detail Circuit admin" width="974" height="430"></a>
      <button type="button" class="menu" data-menu aria-expanded="false" aria-controls="menu"><?= icon('menu') ?>Menu<?php if ($new): ?> <b><?= $new ?></b><?php endif ?></button>
    </div>
    <div id="menu" class="drawer">
      <nav aria-label="Admin">
        <?php foreach (MENU as $heading => $pages): ?>
          <?php if ($heading): ?><p><?= $heading ?></p><?php endif ?>
          <?php foreach ($pages as $key => $label): ?>
            <a href="/admin/?page=<?= $key ?>"<?= $key === $page ? ' aria-current="page"' : '' ?>><?= icon($key) ?><?= h($label) ?><?php if ($key === 'enquiries' && $new): ?> <b><?= $new ?><span class="sr"> new</span></b><?php endif ?></a>
          <?php endforeach ?>
        <?php endforeach ?>
      </nav>
      <div class="foot">
        <a href="/" target="_blank" rel="noopener"><?= icon('site') ?>View website</a>
        <form method="post" action="/admin/"><?= csrf() ?><button name="sign_out" value="1"><?= icon('out') ?>Sign out</button></form>
        <small><?= h($admin['email']) ?></small>
      </div>
    </div>
  </aside>
  <main id="main">
    <h1><?= h($title) ?></h1>
    <?php if ($flash): ?><p class="flash<?= $flash[1] ? ' bad' : '' ?>" role="<?= $flash[1] ? 'alert' : 'status' ?>"><?= h($flash[0]) ?></p><?php endif ?>
    <?= $content ?>
  </main>
</body>
<?php endif ?>
</html>
