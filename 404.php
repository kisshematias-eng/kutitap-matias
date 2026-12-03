<?php
require __DIR__ . '/includes/config.php';

http_response_code(404);
$pageTitle = 'Page not found';
require __DIR__ . '/includes/header.php';

partial('not-found');

require __DIR__ . '/includes/footer.php';
