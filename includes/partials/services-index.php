<?php
/**
 * Editorial "table of contents" of services. Each row links to its section
 * on the Services page; a sun-yellow wash rises behind the row on hover/focus.
 */
?>
<ol class="services-index">
    <?php foreach (services() as $i => $service): ?>
        <li <?= reveal($i * 60, 'services-index__item') ?>>
            <a href="services.php#<?= e($service['slug']) ?>" class="services-index__link">
                <span class="services-index__wash" aria-hidden="true"></span>
                <span class="services-index__num"><?= e($service['number']) ?></span>
                <span class="services-index__name">
                    <?= icon($service['icon'], 'icon icon--lg services-index__icon') ?>
                    <span class="services-index__title"><?= e($service['title']) ?></span>
                </span>
                <span class="services-index__summary"><?= e($service['summary']) ?></span>
                <span class="services-index__arrow">
                    <?= icon('arrow-up-right', 'icon icon--xl') ?>
                </span>
            </a>
        </li>
    <?php endforeach; ?>
</ol>
