<?php
/**
 * Editorial page header for inner pages.
 * Variables: $eyebrow, $titleHtml (trusted markup), optional $index and $lead.
 */
?>
<header class="page-hero">
    <?= twinkle('page-hero__star animate-spin-slow') ?>
    <div class="container page-hero__inner">
        <div class="page-hero__top">
            <?= eyebrow($eyebrow) ?>
            <?php if (!empty($index)): ?>
                <span class="page-hero__index" aria-hidden="true"><?= e($index) ?></span>
            <?php endif; ?>
        </div>
        <h1 class="page-hero__title"><?= $titleHtml ?></h1>
        <?php if (!empty($lead)): ?>
            <p class="page-hero__lead"><?= e($lead) ?></p>
        <?php endif; ?>
    </div>
</header>
