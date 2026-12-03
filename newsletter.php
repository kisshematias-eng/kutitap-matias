<?php
/**
 * Handles the newsletter sign-up form (includes/partials/newsletter.php).
 * Saves the address to storage/newsletter-signups.csv, then redirects back
 * to the page the visitor came from with a success or error message.
 */
require __DIR__ . '/includes/config.php';

// Only these pages contain the sign-up form
$allowedReturns = ['index.php', 'updates.php'];
$return = in_array($_POST['return'] ?? '', $allowedReturns, true) ? $_POST['return'] : 'index.php';
$back   = $return . '#newsletter';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect($back);
}

$site  = site();
$email = clean_line($_POST['email'] ?? '', 254);
$role  = clean_line($_POST['role'] ?? '');
if (!in_array($role, $site['audiences'], true)) {
    $role = $site['audiences'][0];
}

if (!verify_csrf($_POST['csrf_token'] ?? null)) {
    flash_set('newsletter', [
        'status' => 'failed', 'email' => $email, 'role' => $role,
        'message' => 'Your session expired, so you weren’t signed up. Please try again.',
    ]);
    redirect($back);
}

// Honeypot filled in: treat as a bot, pretend it worked and store nothing.
if (clean_line($_POST['website'] ?? '') !== '') {
    flash_set('newsletter', ['status' => 'success', 'email' => $email]);
    redirect($back);
}

if ($error = validate_email_field($email)) {
    flash_set('newsletter', ['status' => 'error', 'email' => $email, 'role' => $role, 'message' => $error]);
    redirect($back);
}

if (is_rate_limited('newsletter')) {
    flash_set('newsletter', [
        'status' => 'failed', 'email' => $email, 'role' => $role,
        'message' => 'You’ve just signed up. Please wait a moment before trying again.',
    ]);
    redirect($back);
}

$saved = save_csv_row(
    'newsletter-signups.csv',
    ['Received', 'Email', 'Interested as', 'Source'],
    [date('Y-m-d H:i:s'), $email, $role, 'website']
);

if (!$saved) {
    flash_set('newsletter', ['status' => 'failed', 'email' => $email, 'role' => $role]);
    redirect($back);
}

mark_submitted('newsletter');
flash_set('newsletter', ['status' => 'success', 'email' => $email]);
redirect($back);
