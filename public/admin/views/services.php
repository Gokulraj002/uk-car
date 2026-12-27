<?php
$id = is_string($_GET['id'] ?? null) ? $_GET['id'] : '';
$saved = contents();
$row = $id && $id !== 'new' ? query('SELECT * FROM services WHERE id = ?', [$id])->fetch() : null;
if ($row || $id === 'new'):
    $old = $_SESSION['old'] ?? null;
    unset($_SESSION['old']);
    $row ??= ['id' => '', 'kind' => 'package', 'name' => '', 'price_small' => null, 'price_medium' => null, 'price_large' => null, 'price_xl' => null, 'covers' => '[]'];
    $s = service_details($row, $saved);
    if ($id === 'new') $s = [...$s, 'label' => '', 'h1' => ''];
    $lines = fn($v) => is_array($v) ? implode("\n", $v) : $v;
    $v = fn($key) => is_string($old[$key] ?? null) ? $old[$key] : $lines($s[$key] ?? $row[$key] ?? '');
    $ticked = fn($key, $list) => $old ? (array) ($old[$key] ?? []) : $list;
    $extras = query('SELECT id, name FROM extras ORDER BY category, sort, name')->fetchAll();
    $faqs = $old ? array_map(fn($q, $a) => ['q' => (string) $q, 'a' => (string) $a], (array) ($old['faq_q'] ?? []), (array) ($old['faq_a'] ?? [])) : $s['faqs'];
    $kind = $old['kind'] ?? $row['kind'];
    $visible = $old ? isset($old['visible']) : !$s['hidden'];
    $restore = $s['own'] ? '' : 'Empty a box to go back to the original words.';
?>
<p class="crumb"><a href="/admin/?page=services">Services</a> / <?= h($row['name'] ?: 'New service') ?><?php if ($row['id']): ?> <a class="end" href="<?= h(service_url($row['id'])) ?>" target="_blank" rel="noopener"><?= icon('site') ?>View page</a><?php endif ?></p>
<?= form_open('services', ['id' => $row['id']], 'editor', true) ?>
  <section class="card grid">
    <div class="wide"><h2>Name</h2><?php if ($restore): ?><p class="hint"><?= $restore ?></p><?php endif ?></div>
    <?= text_input('Service name', 'name', $v('name'), 'Used in quotes and enquiries', 150, 'required') ?>
    <?= text_input('Short name', 'label', $v('label'), 'For menus and cards. Empty uses the service name', 80) ?>
    <?= text_input('Tag', 'tag', $v('tag'), 'Small label, such as 3-year coating', 60) ?>
    <?php if (!$row['id']): ?>
      <label>Type <small>Packages have prices by vehicle size</small><select name="kind" data-kind><option value="package"<?= $kind === 'package' ? ' selected' : '' ?>>Package</option><option value="specialist"<?= $kind === 'specialist' ? ' selected' : '' ?>>Specialist service, quoted individually</option></select></label>
    <?php endif ?>
    <?php if ($s['own']): ?>
      <label>Home page panel <small>Lists it under one of the four pictures</small><select name="panel"><option value="">None</option><?php foreach (['enhance' => 'Enhance', 'protect' => 'Protect', 'maintain' => 'Maintain', 'restore' => 'Restore'] as $key => $label): ?><option value="<?= $key ?>"<?= $v('panel') === $key ? ' selected' : '' ?>><?= $label ?></option><?php endforeach ?></select></label>
    <?php endif ?>
    <label class="switch wide"><input type="checkbox" name="visible" value="1"<?= $visible ? ' checked' : '' ?>><span></span> Show this service on the website</label>
  </section>

  <?php if ($row['kind'] === 'package'): ?>
  <section class="card grid four" data-package>
    <div class="wide"><h2>Prices</h2><p class="hint">Whole pounds. Leave all four empty to show "On request". Vans are always quoted individually.</p></div>
    <?php foreach (['small', 'medium', 'large', 'xl'] as $size): ?>
      <label><?= SIZES[$size] ?><span class="money"><input name="price_<?= $size ?>" value="<?= h($old["price_$size"] ?? $row["price_$size"]) ?>" inputmode="numeric" maxlength="7"></span></label>
    <?php endforeach ?>
  </section>
  <?php endif ?>

  <section class="card grid">
    <div class="wide"><h2>Description</h2></div>
    <?= text_area('Short summary', 'summary', $v('summary'), 'One sentence, shown on cards and the price list', 2) ?>
    <?= text_input('Page heading', 'h1', $v('h1'), 'Empty uses the service name', 150) ?>
    <?= text_input('Who it suits', 'suits', $v('suits')) ?>
    <?= text_area('Introduction', 'intro', $v('intro'), 'At the top of the page') ?>
    <?= text_area('About this service', 'description', $v('description')) ?>
    <?= text_area('More about it', 'more', $v('more'), 'Second paragraph') ?>
  </section>

  <section class="card grid">
    <div class="wide"><h2>What is included</h2><p class="hint">Write one item per line.</p></div>
    <?= text_area('Key points', 'points', $v('points'), 'Three short ones look best') ?>
    <?php if ($row['kind'] === 'package'): ?>
      <div class="pairs wide" data-package><?= text_area('Exterior', 'exterior', $v('exterior'), '', 6) ?><?= text_area('Interior', 'interior', $v('interior'), '', 6) ?></div>
    <?php endif ?>
    <?php if ($row['kind'] === 'specialist' || !$row['id']): ?><div class="wide" data-specialist><?= text_area('What it covers', 'covers', $v('covers'), '', 5) ?></div><?php endif ?>
  </section>

  <section class="card grid photo-edit">
    <div class="wide"><h2>Photo</h2></div>
    <img src="<?= h($s['image']) ?>" alt="Current photo" data-preview>
    <div class="stack">
      <label>Choose a new photo <small>JPG, PNG or WebP, up to <?= h(ini_get('upload_max_filesize')) ?></small><input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
      <?= text_input('What the new photo shows', 'alt', isset($saved["service.{$row['id']}.image"]) ? $s['alt'] : '', 'For people who cannot see it', 200) ?>
      <?php if (isset($saved["service.{$row['id']}.image"])): ?><label class="check"><input type="checkbox" name="image_reset" value="1"> Go back to the original photo</label><?php endif ?>
    </div>
  </section>

  <?php if ($row['kind'] === 'package'): ?>
  <section class="card" data-package>
    <h2>Extras</h2>
    <p class="hint">Included extras are never charged twice. Offered extras are suggested on this service's page.</p>
    <div class="scroll"><table class="ticks-table">
      <thead><tr><th>Extra</th><th>Included</th><th>Offered</th></tr></thead>
      <tbody><?php $in = $ticked('included', json_decode($row['covers'], true) ?: []); $offer = $ticked('offered', $s['extras']); foreach ($extras as $e): ?>
        <tr><th scope="row"><?= h($e['name']) ?></th>
          <td><input type="checkbox" name="included[]" value="<?= h($e['id']) ?>" aria-label="<?= h($e['name']) ?> is included"<?= in_array($e['id'], $in, true) ? ' checked' : '' ?>></td>
          <td><input type="checkbox" name="offered[]" value="<?= h($e['id']) ?>" aria-label="Offer <?= h($e['name']) ?>"<?= in_array($e['id'], $offer, true) ? ' checked' : '' ?>></td></tr>
      <?php endforeach ?></tbody>
    </table></div>
  </section>
  <?php endif ?>

  <section class="card">
    <h2>Questions</h2>
    <p class="hint">Shown near the bottom of this service's page.</p>
    <?= faq_editor($faqs) ?>
  </section>
  <div class="save"><button><?= $row['id'] ? 'Save changes' : 'Add service' ?></button><a href="/admin/?page=services">Cancel</a></div>
</form>
<?php if ($row['id'] && $s['own']): ?>
<details class="card delete"><summary>Delete this service</summary>
  <?= form_open('services', ['id' => $row['id']], 'stack') ?><p>It disappears from the website for good. Past enquiries stay.</p><button class="danger" name="do" value="delete">Delete for good</button></form>
</details>
<?php endif ?>
<?php else: unset($_SESSION['old']); $rows = query('SELECT * FROM services ORDER BY kind, sort, id')->fetchAll(); ?>
<div class="intro"><p>Change names, prices, words and photos, or add your own services. The arrows set the order customers see.</p><a class="button" href="/admin/?page=services&amp;id=new">Add a service</a></div>
<?php foreach (['package' => 'Packages', 'specialist' => 'Specialist services'] as $kind => $title): $list = array_values(array_filter($rows, fn($r) => $r['kind'] === $kind)); ?>
<h2 class="group"><?= $title ?></h2>
<ul class="services">
  <?php foreach ($list as $i => $r): $s = service_details($r, $saved); ?>
  <li class="card<?= $s['hidden'] ? ' off' : '' ?>">
    <img src="<?= h($s['image']) ?>" alt="" loading="lazy">
    <div class="what"><h3><a href="/admin/?page=services&amp;id=<?= h(rawurlencode($r['id'])) ?>"><?= h($s['label']) ?></a></h3><p><?= price_line($r) ?><?php if ($s['hidden']): ?> <i class="status">Hidden</i><?php endif ?><?php if ($s['own']): ?> <i class="status booked">Added by you</i><?php endif ?></p></div>
    <?= form_open('services', ['id' => $r['id']], 'tools') ?>
      <button class="tool" name="do" value="up" aria-label="Move <?= h($s['label']) ?> up"<?= $i === 0 ? ' disabled' : '' ?>><?= icon('up') ?></button>
      <button class="tool" name="do" value="down" aria-label="Move <?= h($s['label']) ?> down"<?= $i === count($list) - 1 ? ' disabled' : '' ?>><?= icon('down') ?></button>
      <button class="tool" name="do" value="toggle"><?= $s['hidden'] ? 'Show' : 'Hide' ?></button>
      <a class="tool strong" href="/admin/?page=services&amp;id=<?= h(rawurlencode($r['id'])) ?>">Edit</a>
    </form>
  </li>
  <?php endforeach ?>
</ul>
<?php endforeach; endif ?>
