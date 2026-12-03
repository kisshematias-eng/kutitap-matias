<?php
/**
 * Site settings. Every page loads this file first.
 */
declare(strict_types=1);

const SITE_NAME = 'Kutitap Collective';
const SITE_URL  = 'https://kutitap.org'; // Public address, used in Open Graph tags

// ---- Contact form delivery -------------------------------------------------
// Every enquiry is saved to storage/contact-messages.csv.
// Set MAIL_ENABLED to true once PHP can send email (configure
// C:\xampp\sendmail\sendmail.ini and php.ini, or use your web host's mail).
const CONTACT_TO   = 'hello@kutitap.org';
const MAIL_FROM    = 'no-reply@kutitap.org';
const MAIL_ENABLED = false;

// Saved form submissions (this folder is blocked from the web by storage/.htaccess)
define('STORAGE_DIR', dirname(__DIR__) . '/storage');

// Minimum seconds between two submissions of the same form from one visitor
const FORM_COOLDOWN_SECONDS = 30;

date_default_timezone_set('Asia/Manila');

if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
        'use_strict_mode' => true,
    ]);
}

require __DIR__ . '/functions.php';
require __DIR__ . '/icons.php';
require __DIR__ . '/forms.php';
require __DIR__ . '/data/site.php';
require __DIR__ . '/data/services.php';
require __DIR__ . '/data/programmes.php';
require __DIR__ . '/data/updates.php';
