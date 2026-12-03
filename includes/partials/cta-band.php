<?php
/**
 * Full-width sun-yellow call to action.
 * Optional variables: $title, $text, $primary and $secondary (['label' => …, 'href' => …]).
 * Pass 'secondary' => false to show only one button.
 */
$title     ??= 'Want to be our next creator?';
$text      ??= 'Get updates on applications, or tell us about yourself today.';
$primary   ??= ['label' => 'Get application updates', 'href' => 'index.php#newsletter'];
$secondary ??= ['label' => 'Contact us', 'href' => 'contact.php?topic=creator'];
?>
<section class="cta-band">
    <?= twinkle('cta-band__star animate-spin-slow') ?>
    <div class="container cta-band__inner">
        <div class="cta-band__text">
            <h2 class="heading-band"><?= e($title) ?></h2>
            <p class="cta-band__lead"><?= e($text) ?></p>
        </div>
        <div class="btn-row">
            <?= button($primary['label'], $primary['href'], 'dark') ?>
            <?php if ($secondary): ?>
                <?= button($secondary['label'], $secondary['href'], 'outline') ?>
            <?php endif; ?>
        </div>
    </div>
</section>
