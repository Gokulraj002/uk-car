<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= h($title) ?> | Detail Circuit admin</title>
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/admin/admin.css">
</head>
<body>
<?php if ($admin): $new = (int) query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn(); ?>
  <header>
    <a class="logo" href="/admin/"><img src="/brand/logo.webp" alt="Detail Circuit admin" width="974" height="430"></a>
    <nav aria-label="Admin">
      <?php foreach (PAGES as $key => $label): ?>
        <a href="/admin/?page=<?= $key ?>"<?= $key === $page ? ' aria-current="page"' : '' ?>><?= h($label) ?><?php if ($key === 'enquiries' && $new): ?> <b><?= $new ?><span class="sr"> new</span></b><?php endif ?></a>
      <?php endforeach ?>
    </nav>
    <div class="side">
      <a href="/" target="_blank" rel="noopener">View website</a>
      <form method="post" action="/admin/"><?= csrf() ?><button class="plain" name="sign_out" value="1">Sign out</button></form>
    </div>
  </header>
<?php endif ?>
  <main<?= $admin ? '' : ' class="narrow"' ?>>
    <?php if (!$admin): ?><img class="brand" src="/brand/mark-dark.webp" alt="Detail Circuit" width="562" height="240"><?php endif ?>
    <h1><?= h($title) ?></h1>
    <?php if ($flash): ?><p class="flash<?= $flash[1] ? ' bad' : '' ?>" role="<?= $flash[1] ? 'alert' : 'status' ?>"><?= h($flash[0]) ?></p><?php endif ?>
    <?= $content ?>
  </main>
</body>
</html>
