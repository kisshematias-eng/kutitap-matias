<?php
require __DIR__ . '/includes/config.php';

$pageTitle       = 'Services';
$pageDescription = 'Content creation, personal branding, creator training, talent management, events and accommodation for live streamers and content creators.';
$currentPage     = 'services';
require __DIR__ . '/includes/header.php';

$services = services();
$programmesBySlug = array_column(programmes(), null, 'slug');
$tones = ['stone', 'ink', 'sun'];

partial('page-hero', [
    'index'     => '03 / Services',
    'eyebrow'   => 'What we do',
    'titleHtml' => 'Support at every stage of a creator’s <em class="text-gold-deep">career.</em>',
    'lead'      => 'From your first stream to your next big opportunity: six ways Kutitap helps live streamers and content creators grow.',
]);
?>

<div class="bg-cream">
    <div class="container pad-sm services-layout">
        <!-- Sticky in-page navigation (large screens) -->
        <aside class="services-layout__aside">
            <nav aria-label="Services" class="page-toc" data-section-nav>
                <p class="label-caps text-muted">On this page</p>
                <ol class="page-toc__list">
                    <?php foreach ($services as $i => $service): ?>
                        <li>
                            <a href="#<?= e($service['slug']) ?>" class="page-toc__link"<?= $i === 0 ? ' aria-current="true"' : '' ?>>
                                <span class="page-toc__num"><?= e($service['number']) ?></span>
                                <?= e($service['title']) ?>
                            </a>
                        </li>
                    <?php endforeach; ?>
                </ol>
                <?= button('Enquire', 'contact.php', 'dark', 'btn--block mt-10') ?>
            </nav>
        </aside>

        <!-- Service sections -->
        <div class="services-layout__main">
            <?php foreach ($services as $i => $service): ?>
                <?php $programme = $programmesBySlug[$service['relatedProgramme'] ?? ''] ?? null; ?>
                <section id="<?= e($service['slug']) ?>" aria-labelledby="<?= e($service['slug']) ?>-title"
                         class="service<?= $i % 2 === 1 ? ' service--flip' : '' ?>" data-section>
                    <div <?= reveal(0, 'service__text') ?>>
                        <div class="service__badge">
                            <span class="service__num"><?= e($service['number']) ?></span>
                            <span class="service__icon"><?= icon($service['icon'], 'icon icon--md') ?></span>
                        </div>
                        <h2 id="<?= e($service['slug']) ?>-title" class="service__title"><?= e($service['title']) ?></h2>
                        <p class="lead mt-5"><?= e($service['summary']) ?></p>

                        <h3 class="label-caps text-gold-deep mt-8">What this covers</h3>
                        <ul class="checklist">
                            <?php foreach ($service['covers'] as $point): ?>
                                <li><?= icon('check', 'icon text-gold-deep') ?><span><?= e($point) ?></span></li>
                            <?php endforeach; ?>
                        </ul>

                        <?php if (!empty($service['pendingDetails'])): ?>
                            <?= pending_note('formats, schedules, eligibility and any fees for this service.', 'light', 'mt-8') ?>
                        <?php endif; ?>

                        <div class="service__actions">
                            <?= button($service['cta']['label'], $service['cta']['href'], 'primary') ?>
                            <?php if ($programme): ?>
                                <a href="<?= e(programme_url($programme['slug'])) ?>" class="arrow-link">
                                    <span class="link-underline">Related: <?= e($programme['name']) ?></span>
                                    <?= icon('arrow-right', 'icon arrow-link__icon') ?>
                                </a>
                            <?php endif; ?>
                        </div>
                    </div>
                    <div <?= reveal(150, 'service__image') ?>>
                        <?= placeholder($service['image'], $tones[$i % 3]) ?>
                    </div>
                </section>
            <?php endforeach; ?>
        </div>
    </div>
</div>

<?php
partial('cta-band', [
    'title'     => 'Not sure where to start?',
    'text'      => 'Tell us where you are in your creator journey and we’ll point you in the right direction.',
    'primary'   => ['label' => 'Contact us', 'href' => 'contact.php'],
    'secondary' => ['label' => 'Explore programmes', 'href' => 'programmes.php'],
]);

require __DIR__ . '/includes/footer.php';
