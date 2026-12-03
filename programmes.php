<?php
require __DIR__ . '/includes/config.php';

$pageTitle       = 'Programmes';
$pageDescription = programmes_intro() . ' Izar Connect Institute, Weekend Palooza Initiative, Alliance de GTK, Homing Heroes Mission, Elite Media Mentors Guild and Mother Tony Initiative.';
$currentPage     = 'programmes';
require __DIR__ . '/includes/header.php';

partial('page-hero', [
    'index'     => '04 / Programmes',
    'eyebrow'   => 'Our programmes',
    'titleHtml' => 'Many names, <em class="text-gold-deep">one mission.</em>',
    'lead'      => programmes_intro(),
]);
?>

<section aria-label="All programmes" class="bg-cream">
    <div class="container pad-sm">
        <ol class="programme-list">
            <?php foreach (programmes() as $i => $programme): ?>
                <li <?= reveal($i * 60, 'programme-list__item') ?>>
                    <a href="<?= e(programme_url($programme['slug'])) ?>" class="programme-list__link">
                        <span class="programme-list__wash" aria-hidden="true"></span>
                        <span class="programme-list__num">0<?= $i + 1 ?></span>
                        <span class="programme-list__name"><?= e($programme['name']) ?></span>
                        <span class="programme-list__info">
                            <?php if ($programme['description']): ?>
                                <span class="programme-list__focus"><?= e($programme['focus']) ?></span>
                                <span class="programme-list__desc"><?= e($programme['description']) ?></span>
                            <?php else: ?>
                                <span class="programme-list__soon">Programme details coming soon</span>
                            <?php endif; ?>
                        </span>
                        <span class="programme-list__arrow"><?= icon('arrow-up-right', 'icon icon--2xl') ?></span>
                    </a>
                </li>
            <?php endforeach; ?>
        </ol>
    </div>
</section>

<?php
partial('cta-band', [
    'title'     => 'Find the right programme for you.',
    'text'      => 'Not sure which programme fits? Tell us a little about yourself and we’ll help.',
    'primary'   => ['label' => 'Ask about a programme', 'href' => 'contact.php?topic=programme'],
    'secondary' => ['label' => 'Get updates', 'href' => 'index.php#newsletter'],
]);

require __DIR__ . '/includes/footer.php';
