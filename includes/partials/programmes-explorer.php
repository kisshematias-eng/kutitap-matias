<?php
/**
 * Accessible tab interface listing the programmes on the dark "night sky" panel.
 * JavaScript switches panels (click, hover, arrow keys, Home/End).
 * Without JavaScript every panel is shown.
 */
$programmes = programmes();
?>
<div class="explorer" data-tabs>
    <div class="explorer__tabs" role="tablist" aria-label="Kutitap programmes" aria-orientation="vertical">
        <?php foreach ($programmes as $i => $programme): ?>
            <button type="button" class="explorer__tab" role="tab"
                    id="programme-tab-<?= $i ?>"
                    aria-controls="programme-panel-<?= $i ?>"
                    aria-selected="<?= $i === 0 ? 'true' : 'false' ?>"
                    tabindex="<?= $i === 0 ? '0' : '-1' ?>"
                    data-tab>
                <span class="explorer__num">0<?= $i + 1 ?></span>
                <span class="explorer__name"><?= e($programme['name']) ?></span>
                <?= twinkle('explorer__star') ?>
            </button>
        <?php endforeach; ?>
    </div>

    <div class="explorer__panels">
        <?php foreach ($programmes as $i => $programme): ?>
            <div class="explorer__panel" role="tabpanel" tabindex="0"
                 id="programme-panel-<?= $i ?>"
                 aria-labelledby="programme-tab-<?= $i ?>"
                 data-panel<?= $i === 0 ? '' : ' hidden' ?>>
                <span class="explorer__big" aria-hidden="true">0<?= $i + 1 ?></span>
                <p class="explorer__focus"><?= e($programme['focus'] ?? 'Programme') ?></p>
                <h3 class="explorer__title"><?= e($programme['name']) ?></h3>

                <?php if ($programme['description']): ?>
                    <p class="explorer__desc"><?= e($programme['description']) ?></p>
                <?php else: ?>
                    <?= pending_note('programme description for ' . e($programme['name']) . '.', 'dark', 'mt-5') ?>
                <?php endif; ?>

                <div class="explorer__links">
                    <a href="<?= e(programme_url($programme['slug'])) ?>" class="arrow-link text-sun">
                        <span class="link-underline">Programme page</span>
                        <?= icon('arrow-right', 'icon arrow-link__icon') ?>
                    </a>
                    <?php if ($programme['link']): ?>
                        <a href="<?= e($programme['link']['href']) ?>" target="_blank" rel="noopener noreferrer" class="arrow-link">
                            <span class="link-underline"><?= e($programme['link']['label']) ?></span>
                            <?= icon('arrow-up-right', 'icon') ?>
                            <span class="sr-only">(opens in a new tab)</span>
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>
