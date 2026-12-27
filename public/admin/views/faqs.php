<?php
$key = is_string($_GET['list'] ?? null) && isset(FAQ_LISTS[$_GET['list']]) ? $_GET['list'] : 'faqs';
$saved = contents()[$key] ?? null;
?>
<nav class="tabs" aria-label="Lists"><?php foreach (FAQ_LISTS as $k => $label): ?><a href="/admin/?page=faqs&amp;list=<?= $k ?>"<?= $k === $key ? ' aria-current="page"' : '' ?>><?= $label ?></a><?php endforeach ?></nav>
<p class="hint lead"><?= $key === 'faqs' ? 'The home page lists the first five. ' : '' ?>Questions about one service are changed under Services. Leave codes such as {signature} as they are: the website swaps them for the current price.</p>
<?= form_open('faqs', ['key' => $key], 'editor') ?>
  <section class="card"><?= faq_editor($saved ?? editable()['faqs'][$key], $key === 'faqs' ? FAQ_GROUPS : []) ?></section>
  <div class="save"><button name="do" value="save">Save changes</button></div>
</form>
<?php if ($saved): ?><?= form_open('faqs', ['key' => $key]) ?><button class="quiet" name="do" value="reset">Go back to the original questions</button></form><?php endif ?>
