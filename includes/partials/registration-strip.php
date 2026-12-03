<?php
/** Trust strip: time helping creators + official registrations (PH SEC, UK Companies House). */
$site = site();
?>
<section aria-label="Registration" class="reg-strip">
    <div class="reg-strip__inner">
        <div class="reg-strip__item">
            <?= icon('sparkles', 'icon icon--lg text-gold-deep') ?>
            <p class="reg-strip__experience"><?= e($site['experience']) ?></p>
        </div>
        <?php foreach ($site['registrations'] as $registration): ?>
            <a href="<?= e($registration['href']) ?>" target="_blank" rel="noopener noreferrer" class="reg-strip__item reg-strip__link">
                <?= icon('shield-check', 'icon icon--lg text-gold-deep') ?>
                <span class="reg-strip__body">
                    <span class="reg-strip__title"><?= e($registration['label']) ?></span>
                    <span class="reg-strip__meta"><?= e($registration['body'] . ' · ' . $registration['linkLabel']) ?></span>
                </span>
                <?= icon('arrow-up-right', 'icon icon--md reg-strip__arrow') ?>
                <span class="sr-only">(opens in a new tab)</span>
            </a>
        <?php endforeach; ?>
    </div>
</section>
