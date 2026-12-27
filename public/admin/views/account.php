<?php $list = query('SELECT id, email, created_at FROM admins ORDER BY id')->fetchAll() ?>
<div class="split even">
  <form method="post" action="/admin/?page=account" class="card stack">
    <?= csrf() ?>
    <h2>Change your password</h2>
    <p><?= h($admin['email']) ?></p>
    <label>Current password <input type="password" name="current" autocomplete="current-password" required></label>
    <label>New password <small>At least <?= MIN_PASSWORD ?> characters</small><input type="password" name="password" autocomplete="new-password" minlength="<?= MIN_PASSWORD ?>" required></label>
    <label>New password again <input type="password" name="again" autocomplete="new-password" required></label>
    <button name="do" value="password">Change password</button>
  </form>
  <form method="post" action="/admin/?page=account" class="card stack">
    <?= csrf() ?>
    <h2>Add another admin</h2>
    <p>Admins can see every enquiry and change everything here.</p>
    <label>Their email <input type="email" name="email" autocomplete="off" required></label>
    <label>Their password <small>At least <?= MIN_PASSWORD ?> characters</small><input type="password" name="password" autocomplete="new-password" minlength="<?= MIN_PASSWORD ?>" required></label>
    <label>Their password again <input type="password" name="again" autocomplete="new-password" required></label>
    <label>Your own password <input type="password" name="current" autocomplete="current-password" required></label>
    <button name="do" value="add">Add admin</button>
  </form>
</div>
<h2 class="group">Everyone with access</h2>
<div class="tiles">
<?php foreach ($list as $a): ?>
  <article class="card">
    <h3><?= h($a['email']) ?></h3>
    <p>Added <?= when($a['created_at'], 'j M Y') ?></p>
    <?php if ($a['id'] === $admin['id']): ?><p class="hint">This is you.</p><?php else: ?>
    <details><summary>Remove</summary>
      <form method="post" action="/admin/?page=account" class="stack">
        <?= csrf() ?><input type="hidden" name="id" value="<?= $a['id'] ?>">
        <label>Your own password <input type="password" name="current" autocomplete="current-password" required></label>
        <button class="danger" name="do" value="remove">Remove admin</button>
      </form>
    </details><?php endif ?>
  </article>
<?php endforeach ?>
</div>
