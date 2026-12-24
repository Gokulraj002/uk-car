<p>This page appears once, until the first admin account exists.</p>
<form method="post" action="/admin/" class="card stack">
  <?= csrf() ?>
  <label>Setup key <small>The setup_key you wrote in detail-circuit-config.php</small><input type="password" name="setup_key" autocomplete="off" required></label>
  <label>Your email <input type="email" name="email" autocomplete="username" required></label>
  <label>Choose a password <small>At least <?= MIN_PASSWORD ?> characters</small><input type="password" name="password" autocomplete="new-password" minlength="<?= MIN_PASSWORD ?>" required></label>
  <label>Password again <input type="password" name="again" autocomplete="new-password" required></label>
  <button>Create admin account</button>
</form>
