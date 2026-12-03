<?php
/**
 * Form helpers used by contact.php and newsletter.php:
 * CSRF protection, input cleaning, validation, rate limiting,
 * saving submissions to CSV and sending email.
 */
declare(strict_types=1);

const ORG_TOPICS = ['partnership', 'brand', 'media'];
const MESSAGE_MIN = 20;
const MESSAGE_MAX = 3000;

function contact_topics(): array
{
    return [
        'creator'       => 'I’m a creator (services, training or applications)',
        'partnership'   => 'Partnership or collaboration',
        'brand'         => 'Brand enquiry',
        'programme'     => 'A specific programme',
        'accommodation' => 'Accommodation',
        'parent'        => 'Parent or guardian enquiry',
        'media'         => 'Media or press',
        'other'         => 'Something else',
    ];
}

// ---- CSRF ---------------------------------------------------------------------

function csrf_token(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf_token" value="' . e(csrf_token()) . '">';
}

function verify_csrf(mixed $token): bool
{
    return is_string($token)
        && !empty($_SESSION['csrf_token'])
        && hash_equals($_SESSION['csrf_token'], $token);
}

// ---- Input cleaning -------------------------------------------------------------

/** One line of text: trimmed, no control characters, limited length. */
function clean_line(mixed $value, int $max = 200): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\x00-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

/** Multi-line text: normalised line endings, no control characters except newlines and tabs. */
function clean_text(mixed $value, int $max = 10000): string
{
    $value = is_string($value) ? $value : '';
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr($value, 0, $max);
}

// ---- Validation (same rules and messages as assets/js/main.js) -------------------

function is_valid_email(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false
        && preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u', $email) === 1;
}

function validate_email_field(string $email): ?string
{
    if ($email === '') {
        return 'Please enter your email address.';
    }
    if (!is_valid_email($email)) {
        return 'Please enter a valid email address, like name@example.com.';
    }
    return null;
}

/** Returns field => message for every problem found (empty array when valid). */
function validate_contact(array $values): array
{
    $errors = [];

    $name = trim($values['name']);
    if ($name === '') {
        $errors['name'] = 'Please tell us your name.';
    } elseif (mb_strlen($name) < 2) {
        $errors['name'] = 'Your name looks a little short.';
    }

    if ($emailError = validate_email_field($values['email'])) {
        $errors['email'] = $emailError;
    }

    if (!array_key_exists($values['topic'], contact_topics())) {
        $errors['topic'] = 'Please choose what your message is about.';
    }

    $message = trim($values['message']);
    if ($message === '') {
        $errors['message'] = 'Please write a message.';
    } elseif (mb_strlen($message) < MESSAGE_MIN) {
        $errors['message'] = 'Please give us a little more detail (at least 20 characters).';
    } elseif (mb_strlen($values['message']) > MESSAGE_MAX) {
        $errors['message'] = 'Please keep your message under 3,000 characters.';
    }

    if (!$values['consent']) {
        $errors['consent'] = 'Please confirm we can use your details to reply.';
    }

    return $errors;
}

// ---- Rate limiting (per visitor session) -------------------------------------

function is_rate_limited(string $form): bool
{
    $last = $_SESSION['last_submit'][$form] ?? 0;
    return (time() - $last) < FORM_COOLDOWN_SECONDS;
}

function mark_submitted(string $form): void
{
    $_SESSION['last_submit'][$form] = time();
}

// ---- Flash messages (survive one redirect) ---------------------------------------

function flash_set(string $key, array $data): void
{
    $_SESSION['flash'][$key] = $data;
}

function flash_get(string $key): ?array
{
    $data = $_SESSION['flash'][$key] ?? null;
    unset($_SESSION['flash'][$key]);
    return $data;
}

function redirect(string $url): never
{
    header('Location: ' . $url, true, 303);
    exit;
}

// ---- Storage ----------------------------------------------------------------------

/** Stops spreadsheet programs treating a value as a formula. */
function csv_safe(string $value): string
{
    return preg_match('/^[=+\-@\t\r]/', $value) ? "'" . $value : $value;
}

/** Appends one row to storage/<file>, writing the header row first if the file is new. */
function save_csv_row(string $file, array $header, array $row): bool
{
    if (!is_dir(STORAGE_DIR) && !mkdir(STORAGE_DIR, 0775, true)) {
        return false;
    }
    $path  = STORAGE_DIR . '/' . $file;
    $isNew = !is_file($path);

    $handle = fopen($path, 'ab');
    if ($handle === false) {
        return false;
    }
    $ok = flock($handle, LOCK_EX);
    if ($ok && $isNew) {
        fwrite($handle, "\xEF\xBB\xBF"); // UTF-8 BOM so Excel shows accents and curly quotes correctly
        $ok = fputcsv($handle, $header, ',', '"', '') !== false;
    }
    if ($ok) {
        $ok = fputcsv($handle, array_map('csv_safe', $row), ',', '"', '') !== false;
    }
    flock($handle, LOCK_UN);
    fclose($handle);
    return $ok;
}

// ---- Email ------------------------------------------------------------------------

function send_contact_email(array $values): bool
{
    $topic   = contact_topics()[$values['topic']];
    $subject = 'Website enquiry: ' . $topic;

    $body = "New message from the Kutitap Collective website\n\n"
        . 'Name: ' . $values['name'] . "\n"
        . 'Email: ' . $values['email'] . "\n"
        . 'Topic: ' . $topic . "\n"
        . ($values['organisation'] !== '' ? 'Organisation: ' . $values['organisation'] . "\n" : '')
        . "\nMessage:\n" . $values['message'] . "\n\n"
        . 'Sent: ' . date('j F Y, g:i A') . "\n";

    // The email address has already been validated, so it cannot contain line breaks
    // (which is how header-injection attacks work).
    $headers = [
        'From'         => SITE_NAME . ' website <' . MAIL_FROM . '>',
        'Reply-To'     => $values['email'],
        'Content-Type' => 'text/plain; charset=UTF-8',
        'MIME-Version' => '1.0',
    ];

    // @ hides PHP's warning when no mail server is configured; we check the result instead.
    return @mail(CONTACT_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
}

// ---- Small rendering helpers for form fields ------------------------------------

/** Inline error message under a field. Always printed (hidden when empty) so JavaScript can update it. */
function field_error(string $id, ?string $error, string $class = 'field__error'): string
{
    return '<p id="' . e($id) . '-error" class="' . e($class) . '"' . ($error ? '' : ' hidden') . ' data-error-for="' . e($id) . '">'
        . icon('circle-alert', 'icon') . '<span>' . e($error ?? '') . '</span></p>';
}

/** Honeypot field: hidden from people, but spam bots fill it in. */
function honeypot_field(): string
{
    return '<div class="honeypot" aria-hidden="true"><label>Leave this empty'
        . '<input type="text" name="website" tabindex="-1" autocomplete="off" value=""></label></div>';
}
