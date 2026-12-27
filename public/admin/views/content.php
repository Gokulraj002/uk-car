<?php
$groups = array_column(editable()['groups'], null, 'id');
$at = is_string($_GET['group'] ?? null) && isset($groups[$_GET['group']]) ? $_GET['group'] : 'home';
$saved = contents();
?>
<nav class="tabs" aria-label="Pages"><?php foreach ($groups as $key => $g): ?><a href="/admin/?page=content&amp;group=<?= $key ?>"<?= $key === $at ? ' aria-current="page"' : '' ?>><?= h($g['title']) ?></a><?php endforeach ?></nav>
<p class="hint lead">Empty a box to go back to the original words. Put *stars* around a word to highlight it. Leave codes such as {signature} as they are: the website swaps them for the current price.</p>
<?= form_open('content', ['group' => $at], 'editor') ?>
  <?php foreach ($groups[$at]['sections'] as $section): $fields = array_filter($section['fields'], fn($f) => $f['type'] !== 'photo'); if (!$fields) continue; ?>
  <section class="card grid">
    <div class="wide"><h2><?= h($section['title']) ?></h2><?php if (isset($section['note'])): ?><p class="hint"><?= h($section['note']) ?></p><?php endif ?></div>
    <?php foreach ($fields as $f):
        $value = $saved[$f['key']] ?? $f['value'];
        $label = $f['label'] . (isset($saved[$f['key']]) ? ' (changed)' : '');
        echo $f['type'] === 'line' && mb_strlen($f['value']) < 60 ? text_input($label, "v[{$f['key']}]", $value) : text_area($label, "v[{$f['key']}]", $value, $f['type'] === 'list' ? 'One item per line' : '', 2);
    endforeach ?>
  </section>
  <?php endforeach ?>
  <div class="save"><button>Save changes</button><a href="/" target="_blank" rel="noopener">View website</a></div>
</form>
