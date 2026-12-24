<form method="post" action="/admin/?page=<?= $page ?>" class="row">
  <?= csrf() ?><input type="hidden" name="id" value="<?= $item['id'] ?>">
  <button class="quiet" name="do" value="toggle"><?= $item['visible'] ? 'Hide' : 'Show' ?></button>
  <details><summary>Delete</summary><button class="danger" name="do" value="delete">Delete <?= $what ?> for good</button></details>
</form>
