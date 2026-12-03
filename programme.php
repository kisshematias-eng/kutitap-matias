<?php
/** Programme detail page: programme.php?slug=izar-connect-institute */
require __DIR__ . '/includes/config.php';

$programmes = programmes();
$slug       = is_string($_GET['slug'] ?? null) ? $_GET['slug'] : '';
$index      = programme_index($slug);
$currentPage = 'programmes';

// Unknown programme: show the 404 page
if ($index === null) {
    http_response_code(404);
    $pageTitle = 'Programme not found';
    require __DIR__ . '/includes/header.php';
    partial('not-found');
    require __DIR__ . '/includes/footer.php';
    exit;
}

$programme     = $programmes[$index];
$count         = count($programmes);
$prev          = $programmes[($index - 1 + $count) % $count];
$next          = $programmes[($index + 1) % $count];
$related       = array_filter(services(), fn(array $s): bool => in_array($s['slug'], $programme['relatedServices'], true));

$pageTitle       = $programme['name'];
$pageDescription = $programme['description']
    ? $programme['name'] . ': ' . $programme['description'] . ' A Kutitap Collective programme.'
    : $programme['name'] . ': a Kutitap Collective programme. ' . programmes_intro();
$canonicalPath   = programme_url($programme['slug']);
require __DIR__ . '/includes/header.php';
?>

<header class="programme-hero grain">
    <?= starfield('starfield--half') ?>
    <div class="container programme-hero__inner">
        <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
                <li><a href="programmes.php" class="link-underline">Programmes</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page"><?= e($programme['name']) ?></li>
            </ol>
        </nav>
        <div class="programme-hero__grid">
            <div class="programme-hero__main">
                <?= eyebrow($programme['focus'] ?? 'A Kutitap programme', 'light') ?>
                <h1 class="programme-hero__title"><?= e($programme['name']) ?></h1>
            </div>
            <p class="programme-hero__num" aria-hidden="true">0<?= $index + 1 ?></p>
        </div>
    </div>
</header>

<section class="bg-cream">
    <div class="container pad-md programme-body">
        <div class="programme-body__main">
            <div <?= reveal() ?>>
                <h2 class="label-caps text-gold-deep">About the programme</h2>
                <?php if ($programme['description']): ?>
                    <p class="programme-body__statement"><?= e($programme['description']) ?></p>
                    <?php foreach ($programme['details'] ?? [] as $i => $paragraph): ?>
                        <p class="lead <?= $i === 0 ? 'mt-8' : 'mt-4' ?>"><?= e($paragraph) ?></p>
                    <?php endforeach; ?>
                <?php else: ?>
                    <div class="mt-6">
                        <p class="programme-body__intro"><?= e($programme['name']) ?> is one of Kutitap Collective’s programmes.</p>
                        <?= pending_note('an overview of ' . e($programme['name']) . ': who it is for, what participants do, and how to join. These details are not published on the current website.', 'light', 'mt-4') ?>
                    </div>
                <?php endif; ?>
            </div>

            <div <?= reveal(100) ?>>
                <p class="quote-rule mt-10"><?= e(programmes_intro()) ?></p>
            </div>

            <div <?= reveal(200, 'btn-row mt-10') ?>>
                <?php if ($programme['link']): ?>
                    <?= button($programme['link']['label'], $programme['link']['href'], 'dark') ?>
                <?php endif; ?>
                <?= button(
                    'Ask about this programme',
                    'contact.php?topic=programme&programme=' . rawurlencode($programme['slug']),
                    $programme['link'] ? 'outline' : 'dark'
                ) ?>
            </div>

            <?php if (!empty($programme['online'])): ?>
                <div <?= reveal(225, 'mt-14') ?>>
                    <h2 class="label-caps text-gold-deep">Find <?= e($programme['name']) ?> online</h2>
                    <ul class="social-list">
                        <?php foreach ($programme['online'] as $online): ?>
                            <li><a href="<?= e($online['href']) ?>" target="_blank" rel="noopener noreferrer" class="social-list__link"><?= e($online['label']) ?></a></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <?php if ($related): ?>
                <div <?= reveal(250, 'mt-14') ?>>
                    <h2 class="label-caps text-gold-deep">Related service</h2>
                    <ul class="related-list">
                        <?php foreach ($related as $service): ?>
                            <li>
                                <a href="services.php#<?= e($service['slug']) ?>" class="related-list__link">
                                    <span>
                                        <span class="related-list__title"><?= e($service['title']) ?></span>
                                        <span class="related-list__summary"><?= e($service['summary']) ?></span>
                                    </span>
                                    <?= icon('arrow-right', 'icon icon--md arrow-link__icon') ?>
                                </a>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>
        </div>

        <div <?= reveal(150, 'programme-body__image') ?>>
            <?= placeholder($programme['name'] . ': programme photography or logo', 'sun') ?>
        </div>
    </div>
</section>

<!-- Previous / next programme -->
<nav aria-label="More programmes" class="pager">
    <a href="<?= e(programme_url($prev['slug'])) ?>" class="pager__link pager__link--prev">
        <?= icon('arrow-left', 'icon icon--lg pager__icon') ?>
        <span>
            <span class="label-caps text-muted pager__label">Previous</span>
            <span class="pager__name"><?= e($prev['name']) ?></span>
        </span>
    </a>
    <a href="<?= e(programme_url($next['slug'])) ?>" class="pager__link pager__link--next">
        <span>
            <span class="label-caps text-muted pager__label">Next</span>
            <span class="pager__name"><?= e($next['name']) ?></span>
        </span>
        <?= icon('arrow-right', 'icon icon--lg pager__icon') ?>
    </a>
</nav>

<?php
partial('cta-band');
require __DIR__ . '/includes/footer.php';
