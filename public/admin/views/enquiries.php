<?php
$id = (int) ($_GET['id'] ?? 0);
$e = $id ? query('SELECT * FROM enquiries WHERE id = ?', [$id])->fetch() : null;
if ($e):
    $tel = preg_replace('/[^\d+]/', '', $e['phone']);
    $rows = [
        'Email' => $e['email'], 'Service' => $e['service'], 'Vehicle' => "{$e['vehicle']} ({$e['vehicle_size']})", 'Extras' => $e['extras'] ?: 'None',
        'Guide price' => $e['guide_price'], 'To be priced' => $e['to_price'] ?: 'Nothing',
        'Preferred date' => $e['preferred_date'] ? date('l j F Y', strtotime($e['preferred_date'])) : 'Flexible',
        'Where' => $e['address'], 'Customer notes' => $e['notes'] ?: 'None', 'Received' => when($e['created_at']),
    ];
?>
<p class="crumb"><a href="/admin/?page=enquiries">Enquiries</a> / <?= h($e['name']) ?></p>
<div class="split">
  <section class="card">
    <h2><?= h($e['name']) ?></h2>
    <div class="row contact"><a class="button" href="tel:<?= h($tel) ?>">Call <?= h($e['phone']) ?></a><a class="button quiet" href="https://wa.me/<?= whatsapp_number($e['phone']) ?>" target="_blank" rel="noopener">WhatsApp</a><a class="button quiet" href="mailto:<?= h($e['email']) ?>?subject=<?= rawurlencode("Your Detail Circuit enquiry: {$e['service']}") ?>">Email</a></div>
    <dl><?php foreach ($rows as $label => $value): ?><div><dt><?= $label ?></dt><dd><?= nl2br(h($value)) ?></dd></div><?php endforeach ?></dl>
    <?php if (!$e['emailed']): ?><p class="hint">This enquiry was saved but not emailed to you. Check the enquiry email under Contact details.</p><?php endif ?>
  </section>
  <div class="stack">
    <form method="post" action="/admin/?page=enquiries" class="card stack">
      <?= csrf() ?><input type="hidden" name="id" value="<?= $id ?>">
      <label>Status <select name="status"><?php foreach (STATUSES as $key => $label): ?><option value="<?= $key ?>"<?= $key === $e['status'] ? ' selected' : '' ?>><?= $label ?></option><?php endforeach ?></select></label>
      <label>Your notes <small>Only admins see these</small><textarea name="admin_notes" rows="6" maxlength="5000"><?= h($e['admin_notes']) ?></textarea></label>
      <button>Save</button>
    </form>
    <details class="card">
      <summary>Delete this enquiry</summary>
      <form method="post" action="/admin/?page=enquiries" class="stack">
        <?= csrf() ?><input type="hidden" name="id" value="<?= $id ?>">
        <p>This removes the customer's details for good. It cannot be undone.</p>
        <button class="danger" name="do" value="delete">Delete for good</button>
      </form>
    </details>
  </div>
</div>
<?php else:
    $status = is_string($_GET['status'] ?? null) && isset(STATUSES[$_GET['status']]) ? $_GET['status'] : '';
    $search = is_string($_GET['q'] ?? null) ? mb_substr(trim(mb_scrub($_GET['q'], 'UTF-8')), 0, 100) : '';
    $where = [];
    $values = [];
    if ($status) { $where[] = 'status = ?'; $values[] = $status; }
    if ($search !== '') {
        $like = '%' . addcslashes($search, '%_\\') . '%';
        $where[] = '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR vehicle LIKE ? OR address LIKE ?)';
        array_push($values, $like, $like, $like, $like, $like);
    }
    $sql = $where ? 'WHERE ' . implode(' AND ', $where) : '';
    $total = (int) query("SELECT COUNT(*) FROM enquiries $sql", $values)->fetchColumn();
    $perPage = 25;
    $pages = max(1, (int) ceil($total / $perPage));
    $at = min($pages, max(1, (int) ($_GET['p'] ?? 1)));
    $list = query("SELECT * FROM enquiries $sql ORDER BY id DESC LIMIT $perPage OFFSET " . ($at - 1) * $perPage, $values)->fetchAll();
    $counts = query('SELECT status, COUNT(*) FROM enquiries GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
    $link = fn($p) => '/admin/?' . h(http_build_query(array_filter(['page' => 'enquiries', 'status' => $status, 'q' => $search, 'p' => $p])));
?>
<nav class="tabs" aria-label="Status"><?php foreach (['' => 'All', ...STATUSES] as $key => $label): ?><a href="/admin/?page=enquiries<?= $key ? "&amp;status=$key" : '' ?>"<?= $key === $status ? ' aria-current="page"' : '' ?>><?= $label ?> <small><?= $key ? $counts[$key] ?? 0 : array_sum($counts) ?></small></a><?php endforeach ?></nav>
<div class="intro">
  <form method="get" action="/admin/" class="search"><input type="hidden" name="page" value="enquiries"><?php if ($status): ?><input type="hidden" name="status" value="<?= $status ?>"><?php endif ?>
    <label><span class="sr">Search</span><input type="search" name="q" value="<?= h($search) ?>" placeholder="Name, phone, email, vehicle or address"></label><button class="quiet">Search</button>
  </form>
  <?php if ($counts): ?><a class="button quiet" href="/admin/?page=enquiries&amp;export=1">Download as spreadsheet</a><?php endif ?>
</div>
<?php if (!$list): ?>
<p class="card empty"><?= $where ? 'No enquiries match.' : 'No enquiries yet. They appear here as soon as a customer sends the quote form.' ?></p>
<?php else: ?>
<div class="card scroll">
  <table class="list">
    <thead><tr><th>Received</th><th>Customer</th><th>Service</th><th>Guide price</th><th>Status</th></tr></thead>
    <tbody>
    <?php foreach ($list as $e): ?>
      <tr>
        <td data-label="Received"><?= when($e['created_at']) ?></td>
        <td data-label="Customer"><a href="/admin/?page=enquiries&amp;id=<?= $e['id'] ?>"><?= h($e['name']) ?></a><small><?= h($e['vehicle']) ?></small></td>
        <td data-label="Service"><?= h($e['service']) ?></td>
        <td data-label="Guide price"><?= h($e['guide_price']) ?></td>
        <td data-label="Status"><span class="status <?= $e['status'] ?>"><?= STATUSES[$e['status']] ?></span></td>
      </tr>
    <?php endforeach ?>
    </tbody>
  </table>
</div>
<?php if ($pages > 1): ?><p class="pager"><?php if ($at > 1): ?><a href="<?= $link($at - 1) ?>">Newer</a><?php endif ?> Page <?= $at ?> of <?= $pages ?> <?php if ($at < $pages): ?><a href="<?= $link($at + 1) ?>">Older</a><?php endif ?></p><?php endif ?>
<?php endif; endif ?>
