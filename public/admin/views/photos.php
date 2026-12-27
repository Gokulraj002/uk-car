<?php $saved = contents() ?>
<p class="hint lead">Choose a new photo and press Save. Wide photos of at least 1600 pixels look best. Service photos are changed under Services.</p>
<?php foreach (editable()['groups'] as $g): ?>
<h2 class="group"><?= h($g['title']) ?></h2>
<div class="tiles">
  <?php foreach ($g['sections'] as $section): foreach ($section['fields'] as $f): if ($f['type'] !== 'photo') continue; $changed = isset($saved[$f['key']]); ?>
  <article class="card photo">
    <img src="<?= h($saved[$f['key']] ?? $f['value']) ?>" alt="<?= h($changed ? ($saved["{$f['key']}.alt"] ?? '') : $f['alt']) ?>" loading="lazy" data-preview>
    <h3><?= h($f['label']) ?><?php if ($changed): ?> <i class="status booked">Changed</i><?php endif ?></h3>
    <?= form_open('photos', ['key' => $f['key']], 'stack', true) ?>
      <label><span class="sr">New photo for <?= h($f['label']) ?></span><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required></label>
      <?= text_input('What it shows', 'alt', '', 'For people who cannot see it', 200) ?>
      <div class="row"><button name="do" value="save">Save</button><?php if ($changed): ?><button class="quiet" name="do" value="reset" formnovalidate>Use original</button><?php endif ?></div>
    </form>
  </article>
  <?php endforeach; endforeach ?>
</div>
<?php endforeach ?>
