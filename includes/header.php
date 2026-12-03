<?php
/**
 * Shared page header: <head>, skip link, site header and mobile menu.
 *
 * Set these before including this file:
 *   $pageTitle        e.g. 'About us' (leave empty on the home page)
 *   $pageDescription  meta description (defaults to the site intro)
 *   $currentPage      key from navigation() to highlight: home, about, …
 *   $canonicalPath    optional, e.g. 'programme.php?slug=…'
 */
declare(strict_types=1);

$site            = site();
$pageTitle       = $pageTitle ?? '';
$pageDescription = $pageDescription ?? $site['intro'];
$currentPage     = $currentPage ?? '';
$isHome          = $currentPage === 'home';
$fullTitle       = $pageTitle !== ''
    ? $pageTitle . ' – ' . $site['name']
    : $site['name'] . ' – ' . $site['tagline'];

if (!isset($canonicalPath)) {
    $script        = basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
    $canonicalPath = $script === 'index.php' ? '' : $script;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($fullTitle) ?></title>
    <meta name="description" content="<?= e($pageDescription) ?>">
    <meta name="theme-color" content="#16182B">
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">

    <!-- Open Graph / social sharing. TODO: add an og:image (1200x630) when a brand image is available. -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="<?= e($site['name']) ?>">
    <meta property="og:title" content="<?= e($fullTitle) ?>">
    <meta property="og:description" content="<?= e($pageDescription) ?>">
    <meta property="og:url" content="<?= e(SITE_URL . '/' . $canonicalPath) ?>">
    <meta name="twitter:card" content="summary_large_image">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/styles.css">

    <!-- Lets the CSS know JavaScript is available (used for animations and the mobile menu) -->
    <script>document.documentElement.classList.add('js');</script>

    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Kutitap Collective",
        "url": "https://kutitap.org/",
        "email": "hello@kutitap.org",
        "description": "Kutitap Collective trains live streamers and content creators, manages their careers and connects them with opportunities."
    }
    </script>
</head>
<body>
<a href="#main" class="skip-link">Skip to content</a>

<header class="site-header<?= $isHome ? ' site-header--home' : '' ?>" data-site-header>
    <div class="container site-header__inner">
        <?= logo() ?>

        <nav aria-label="Main" class="site-nav">
            <ul>
                <?php foreach (navigation() as $item): ?>
                    <?php if ($item['page'] === 'home') continue; ?>
                    <li>
                        <a href="<?= e($item['href']) ?>"<?= $item['page'] === $currentPage ? ' aria-current="page"' : '' ?>>
                            <?= e($item['label']) ?>
                        </a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </nav>

        <div class="site-header__actions">
            <span class="site-header__cta">
                <?= button('Get updates', 'index.php#newsletter', 'dark', 'btn--sm') ?>
            </span>
            <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
                <span class="sr-only" data-menu-label>Open menu</span>
                <span class="menu-toggle__open"><?= icon('menu', 'icon icon--md') ?></span>
                <span class="menu-toggle__close"><?= icon('x', 'icon icon--md') ?></span>
            </button>
        </div>
    </div>
</header>

<!-- Mobile / tablet menu -->
<div id="mobile-menu" class="mobile-menu grain" inert data-mobile-menu>
    <?= twinkle('mobile-menu__star') ?>
    <nav aria-label="Mobile" class="mobile-menu__nav">
        <ul>
            <?php foreach (navigation() as $i => $item): ?>
                <li style="--i: <?= $i ?>">
                    <a href="<?= e($item['href']) ?>" class="mobile-menu__link"<?= $item['page'] === $currentPage ? ' aria-current="page"' : '' ?>>
                        <span class="mobile-menu__num">0<?= $i + 1 ?></span>
                        <?= e($item['label']) ?>
                    </a>
                </li>
            <?php endforeach; ?>
        </ul>
    </nav>
    <div class="mobile-menu__foot">
        <p class="mobile-menu__motto"><?= e($site['motto']) ?></p>
        <a href="mailto:<?= e($site['email']) ?>" class="mobile-menu__email"><?= e($site['email']) ?></a>
        <a href="index.php#newsletter" class="mobile-menu__cta">Get updates</a>
    </div>
</div>

<main id="main" tabindex="-1">
