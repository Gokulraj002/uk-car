<?php
$counts = query('SELECT status, COUNT(*) FROM enquiries GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
$month = (int) query("SELECT COUNT(*) FROM enquiries WHERE created_at >= DATE_FORMAT(UTC_DATE(), '%Y-%m-01')")->fetchColumn();
$latest = query('SELECT * FROM enquiries ORDER BY id DESC LIMIT 6')->fetchAll();
$s = settings();
$has = fn($key) => ($s[$key] ?? '') !== '';
$tasks = [
    ['Email that receives enquiries', $has('notify_email'), 'settings', 'Without it, enquiries are only saved here'],
    ['Phone number', $has('phone'), 'settings', 'So customers can call you'],
    ['Public email address', $has('email'), 'settings', 'Shown at the bottom of every page'],
    ['Registered office address', $has('registeredOffice'), 'settings', 'A UK limited company must show this'],
    ['Before and after photos', (bool) query('SELECT 1 FROM gallery LIMIT 1')->fetchColumn(), 'gallery', 'Show your own work'],
    ['First customer review', (bool) query('SELECT 1 FROM reviews LIMIT 1')->fetchColumn(), 'reviews', 'Real reviews only'],
];
$done = count(array_filter($tasks, fn($t) => $t[1]));
$cards = [
    ['New enquiries', $counts['new'] ?? 0, 'status=new', 'Waiting for a reply'],
    ['This month', $month, '', 'Enquiries received'],
    ['Booked', $counts['booked'] ?? 0, 'status=booked', 'Jobs to do'],
    ['Completed', $counts['completed'] ?? 0, 'status=completed', 'Jobs finished'],
];
?>
<div class="stats">
  <?php foreach ($cards as $i => [$label, $number, $link, $hint]): ?>
    <a class="stat<?= $i === 0 && $number ? ' hot' : '' ?>" href="/admin/?page=enquiries<?= $link ? "&amp;$link" : '' ?>"><span><?= $label ?></span><strong><?= $number ?></strong><small><?= $hint ?></small></a>
  <?php endforeach ?>
</div>
<div class="split">
  <div class="stack">
  <section class="card">
    <div class="head"><h2>Latest enquiries</h2><a href="/admin/?page=enquiries">See all</a></div>
    <?php if (!$latest): ?>
      <p class="empty">No enquiries yet. They appear here as soon as a customer sends the quote form.</p>
    <?php else: ?>
      <ul class="feed">
        <?php foreach ($latest as $e): ?>
          <li><a href="/admin/?page=enquiries&amp;id=<?= $e['id'] ?>"><span><strong><?= h($e['name']) ?></strong><small><?= h($e['service']) ?>, <?= h($e['vehicle']) ?></small></span><span><i class="status <?= $e['status'] ?>"><?= STATUSES[$e['status']] ?></i><small><?= when($e['created_at'], 'j M, H:i') ?></small></span></a></li>
        <?php endforeach ?>
      </ul>
    <?php endif ?>
  </section>
    <section class="card">
      <h2>Quick changes</h2>
      <div class="shortcuts">
        <a href="/admin/?page=services&amp;id=new"><?= icon('extras') ?>Add a service</a>
        <a href="/admin/?page=services"><?= icon('services') ?>Change prices</a>
        <a href="/admin/?page=photos"><?= icon('photos') ?>Change photos</a>
        <a href="/admin/?page=content"><?= icon('content') ?>Edit text</a>
      </div>
    </section>
  </div>
  <div class="stack">
    <?php if ($done < count($tasks)): ?>
    <section class="card">
      <div class="head"><h2>Finish your website</h2><span><?= $done ?> of <?= count($tasks) ?></span></div>
      <progress max="<?= count($tasks) ?>" value="<?= $done ?>"><?= $done ?> of <?= count($tasks) ?></progress>
      <ul class="tasks">
        <?php foreach ($tasks as [$label, $ok, $to, $why]): ?>
          <li<?= $ok ? ' class="ok"' : '' ?>><i><?= $ok ? icon('check') : '' ?></i><?php if ($ok): ?><span><?= $label ?><span class="sr">, done</span></span><?php else: ?><a href="/admin/?page=<?= $to ?>"><?= $label ?><small><?= $why ?></small></a><?php endif ?></li>
        <?php endforeach ?>
      </ul>
    </section>
    <?php endif ?>
  </div>
</div>
