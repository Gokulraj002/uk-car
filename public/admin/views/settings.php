<?php $s = settings(); $v = fn($key) => 'name="' . $key . '" value="' . h($s[$key] ?? '') . '"' ?>
<p class="hint lead">Anything left empty stays hidden on the website.</p>
<form method="post" action="/admin/?page=settings" class="card grid">
  <?= csrf() ?>
  <h2 class="wide">Shown on the website</h2>
  <label>Phone <small>Such as 01992 000000</small><input type="tel" <?= $v('phone') ?> maxlength="30"></label>
  <label>Email <input type="email" <?= $v('email') ?> maxlength="190"></label>
  <label>WhatsApp number <input type="tel" <?= $v('whatsapp') ?> maxlength="30"></label>
  <label>Instagram name <small>Without the @</small><input <?= $v('instagram') ?> maxlength="100"></label>
  <label class="wide">Opening hours <input <?= $v('hours') ?> maxlength="200"></label>
  <label class="wide">Registered office address <small>A UK limited company must show this on its website</small><input <?= $v('registeredOffice') ?> maxlength="300"></label>
  <h2 class="wide">Private</h2>
  <label class="wide">Send enquiries to this email <small>Every enquiry is also saved here in the admin panel</small><input type="email" <?= $v('notify_email') ?> maxlength="190"></label>
  <button>Save</button>
</form>
