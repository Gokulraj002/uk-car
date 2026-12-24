<?php
// Runs the finished out/ folder on your own computer, PHP included: npm run start
// On the real host Apache does this job, using public/.htaccess.
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/');
$file = $_SERVER['DOCUMENT_ROOT'] . $path;
$private = preg_match('#(^|/)\.|/api/lib/|/admin/views/|config[^/]*\.php$#', $path) || str_contains($path, '..');
if (!$private && (is_file($file) || is_file(rtrim($file, '/') . '/index.html') || is_file(rtrim($file, '/') . '/index.php'))) return false;
http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
readfile($_SERVER['DOCUMENT_ROOT'] . '/404.html');
