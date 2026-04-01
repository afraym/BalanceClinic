<?php
$distIndex = __DIR__ . '/dist/index.html';

if (!file_exists($distIndex)) {
	http_response_code(503);
	header('Content-Type: text/plain; charset=UTF-8');
	echo "Build output not found. Run npm run build first.";
	exit;
}

header('Content-Type: text/html; charset=UTF-8');

$html = file_get_contents($distIndex);
$html = str_replace('./assets/', 'dist/assets/', $html);

echo $html;
