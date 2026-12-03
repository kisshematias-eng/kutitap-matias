<?php
/**
 * Small helpers shared by every page.
 * They return HTML strings for the reusable pieces of the design
 * (buttons, labels, placeholders, stars), so each page stays short.
 */
declare(strict_types=1);

/** Escape a value for safe output in HTML. Use it on every value you print. */
function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Include a file from includes/partials with its own variables. */
function partial(string $name, array $vars = []): void
{
    extract($vars, EXTR_SKIP);
    require __DIR__ . '/partials/' . $name . '.php';
}

function programme_url(string $slug): string
{
    return 'programme.php?slug=' . rawurlencode($slug);
}

/** Attributes for an element that fades in on scroll (see assets/js/main.js). */
function reveal(int $delay = 0, string $class = ''): string
{
    $html = 'class="' . e(trim('reveal ' . $class)) . '"';
    if ($delay > 0) {
        $html .= ' style="--reveal-delay: ' . $delay . 'ms"';
    }
    return $html;
}

/**
 * Link styled as a button with a sweep-fill hover.
 * Variants: primary (sun), dark (ink), outline, outline-light.
 * External links open in a new tab and get an "up-right" arrow.
 */
function button(string $label, string $href, string $variant = 'primary', string $class = ''): string
{
    $external = (bool) preg_match('#^https?://#', $href);
    $html = '<a class="' . e(trim("btn btn--$variant $class")) . '" href="' . e($href) . '"'
        . ($external ? ' target="_blank" rel="noopener noreferrer"' : '') . '>'
        . '<span>' . e($label) . '</span>'
        . icon($external ? 'arrow-up-right' : 'arrow-right', 'icon btn__icon');
    if ($external) {
        $html .= '<span class="sr-only">(opens in a new tab)</span>';
    }
    return $html . '</a>';
}

/** Small uppercase label that introduces a section. Tone: dark (on light) or light (on dark). */
function eyebrow(string $text, string $tone = 'dark', string $class = ''): string
{
    return '<p class="' . e(trim("eyebrow eyebrow--$tone $class")) . '">'
        . twinkle('eyebrow__star') . e($text) . '</p>';
}

/**
 * Clearly labelled note for content Kutitap still needs to supply.
 * $html is trusted markup written in this project: escape any data with e() first.
 */
function pending_note(string $html, string $tone = 'light', string $class = ''): string
{
    return '<p class="' . e(trim("pending-note pending-note--$tone $class")) . '">'
        . icon('pencil-line', 'icon pending-note__icon')
        . '<span><strong>Content to be supplied: </strong>' . $html . '</span></p>';
}

/**
 * Image placeholder panel. Replace with
 * <img src="assets/images/…" alt="…" loading="lazy"> when photos are available.
 * Tones: stone, ink, sun. Ratios: portrait (4:5), wide (16:10), video (16:9).
 */
function placeholder(string $label, string $tone = 'stone', string $ratio = 'portrait', string $class = ''): string
{
    return '<figure class="' . e(trim("placeholder placeholder--$tone placeholder--$ratio grain $class")) . '"'
        . ' role="img" aria-label="Image placeholder: ' . e($label) . '">'
        . '<div class="placeholder__grid hairline-grid" aria-hidden="true"></div>'
        . twinkle('placeholder__star-lg animate-spin-slow')
        . twinkle('placeholder__star-a animate-twinkle')
        . twinkle('placeholder__star-b animate-twinkle', 'animation-delay: 1.2s')
        . '<figcaption class="placeholder__caption">'
        . icon('image', 'icon placeholder__icon')
        . '<span><span class="placeholder__label">Image placeholder</span>'
        . '<span class="placeholder__desc">' . e($label) . '</span></span>'
        . '</figcaption></figure>';
}

/** Decorative field of twinkling stars ("kutitap" = to twinkle). */
function starfield(string $class = ''): string
{
    // Fixed positions so the composition is deliberate: x%, y%, size, delay (s)
    $stars = [
        [6, 18, 10, 0], [14, 72, 6, 1.4], [22, 34, 4, 2.2], [31, 88, 8, 0.6],
        [41, 12, 5, 2.9], [48, 56, 4, 1.1], [57, 24, 7, 3.3], [63, 80, 5, 0.3],
        [71, 44, 12, 1.8], [78, 10, 4, 2.5], [84, 66, 6, 0.9], [91, 30, 9, 3.6],
        [95, 86, 4, 1.6], [36, 50, 3, 2.0], [87, 50, 3, 0.4],
    ];
    $html = '<div class="' . e(trim("starfield $class")) . '" aria-hidden="true">';
    foreach ($stars as [$x, $y, $size, $delay]) {
        $px = $size * 2;
        $html .= twinkle(
            'starfield__star animate-twinkle',
            "left: {$x}%; top: {$y}%; width: {$px}px; height: {$px}px; animation-delay: {$delay}s"
        );
    }
    return $html . '</div>';
}

/** Wordmark. It takes its colour from the surrounding text. */
function logo(): string
{
    return '<a href="index.php" class="logo" aria-label="Kutitap Collective, home">'
        . twinkle('logo__star')
        . '<span class="logo__text"><span class="logo__name">Kutitap</span>'
        . '<span class="logo__sub">Collective</span></span></a>';
}

/** Format an ISO date (YYYY-MM-DD) with a date() pattern, e.g. format_date('2027-01-18', 'j F Y'). */
function format_date(string $iso, string $pattern): string
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $iso);
    return $date ? $date->format($pattern) : $iso;
}
