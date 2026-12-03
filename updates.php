<?php
require __DIR__ . '/includes/config.php';

$pageTitle       = 'Events & Updates';
$pageDescription = 'Upcoming events, announcements, community activities and programme news from Kutitap Collective.';
$currentPage     = 'updates';
require __DIR__ . '/includes/header.php';

// Category filter works without JavaScript (?category=…); JavaScript filters without reloading.
$categories = update_categories();
$category   = in_array($_GET['category'] ?? '', $categories, true) ? $_GET['category'] : 'All';
$updates    = updates();
$visible    = array_filter($updates, fn(array $u): bool => $category === 'All' || $u['category'] === $category);

partial('page-hero', [
    'index'     => '05 / Events & Updates',
    'eyebrow'   => 'Events & updates',
    'titleHtml' => 'What’s happening at <em class="text-gold-deep">Kutitap.</em>',
    'lead'      => 'Workshops, meet-ups, announcements and programme news, all in one place.',
]);
?>

<!-- Upcoming events -->
<section aria-labelledby="events-title" class="bg-cream">
    <div class="container pad-md side-layout">
        <div <?= reveal(0, 'side-layout__head') ?>>
            <?= eyebrow('Upcoming events') ?>
            <h2 id="events-title" class="heading-section-sm mt-6">Save the date.</h2>
            <p class="text-muted relaxed mt-5">
                Activities to learn, network and unwind together. New dates are announced here and to our mailing list first.
            </p>
        </div>
        <div <?= reveal(150, 'side-layout__body') ?>>
            <?php partial('events-list'); ?>
        </div>
    </div>
</section>

<!-- News & announcements with category filter -->
<section id="news" aria-labelledby="news-title" class="bg-paper border-t-line">
    <div class="container pad-md side-layout">
        <div <?= reveal(0, 'side-layout__head') ?>>
            <?= eyebrow('Latest') ?>
            <h2 id="news-title" class="heading-section-sm mt-6">Announcements &amp; programme news.</h2>
            <div class="filters mt-8" role="group" aria-label="Filter updates by category" data-filters>
                <?php foreach ($categories as $c): ?>
                    <a href="updates.php?category=<?= e(rawurlencode($c)) ?>#news" class="filters__btn"
                       data-filter="<?= e($c) ?>"<?= $c === $category ? ' aria-current="true"' : '' ?>><?= e($c) ?></a>
                <?php endforeach; ?>
            </div>
        </div>
        <div class="side-layout__body">
            <div class="rule-top" aria-live="polite" data-filter-list>
                <?php foreach ($updates as $update): ?>
                    <?php partial('update-item', ['update' => $update, 'hidden' => !in_array($update, $visible, true)]); ?>
                <?php endforeach; ?>
                <p class="filters__empty" data-filter-empty<?= $visible ? ' hidden' : '' ?>>No updates in this category yet.</p>
            </div>
        </div>
    </div>
</section>

<!-- Community activities -->
<section aria-labelledby="community-title" class="bg-ink grain">
    <div class="container pad-lg">
        <div class="split-head split-head--end">
            <div <?= reveal(0, 'split-head__main') ?>>
                <?= eyebrow('Community activities', 'light') ?>
                <h2 id="community-title" class="heading-section-lg mt-6">Networking meets <em class="text-sun">tambay.</em></h2>
            </div>
            <div <?= reveal(100, 'split-head__side') ?>>
                <p class="lead text-cream-75">
                    Relaxed and friendly. Through the Weekend Palooza Initiative, creators learn, network and relax together.
                </p>
                <a href="<?= e(programme_url('weekend-palooza-initiative')) ?>" class="arrow-link arrow-link--base text-sun mt-6">
                    <span class="link-underline">Weekend Palooza Initiative</span>
                    <?= icon('arrow-right', 'icon arrow-link__icon') ?>
                </a>
            </div>
        </div>

        <div class="gallery mt-16">
            <div <?= reveal(0, 'gallery__main') ?>>
                <?= placeholder('Community meet-up: creators chatting and laughing', 'sun', 'wide') ?>
            </div>
            <div class="gallery__side">
                <div <?= reveal(120) ?>>
                    <?= placeholder('Workshop moment: a creator presenting', 'ink', 'video', 'placeholder--bordered') ?>
                </div>
                <div <?= reveal(220) ?>>
                    <?= placeholder('Group photo from a Kutitap event', 'stone', 'video') ?>
                </div>
            </div>
        </div>
    </div>
</section>

<?php
partial('newsletter', ['returnPage' => 'updates.php']);
require __DIR__ . '/includes/footer.php';
