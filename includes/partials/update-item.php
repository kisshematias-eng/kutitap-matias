<?php
/**
 * A single announcement / news row.
 * Variables: $update, optional $headingLevel (3 or 4) and $hidden (bool).
 */
$headingLevel = $headingLevel ?? 3;
$tag          = 'h' . (int) $headingLevel;
?>
<article class="update-item" data-category="<?= e($update['category']) ?>"<?= !empty($hidden) ? ' hidden' : '' ?>>
    <p class="update-item__category">
        <?= e($update['category']) ?>
        <?php if (!empty($update['date'])): ?>
            <time datetime="<?= e($update['date']) ?>"><?= e(format_date($update['date'], 'j F Y')) ?></time>
        <?php endif; ?>
    </p>
    <<?= $tag ?> class="update-item__title"><?= e($update['title']) ?></<?= $tag ?>>
    <p class="update-item__body"><?= e($update['body']) ?></p>
    <?php if (!empty($update['link'])): ?>
        <a href="<?= e($update['link']['href']) ?>" class="arrow-link mt-4">
            <span class="link-underline"><?= e($update['link']['label']) ?></span>
            <?= icon('arrow-right', 'icon arrow-link__icon') ?>
        </a>
    <?php endif; ?>
</article>
