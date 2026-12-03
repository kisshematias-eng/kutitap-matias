<?php
/**
 * Continuous ticker band. The list is printed twice for a seamless loop;
 * the copy is hidden from screen readers. Variable: $items (array of strings).
 */
?>
<div class="marquee">
    <div class="marquee__track">
        <?php foreach ([false, true] as $isCopy): ?>
            <ul class="marquee__row"<?= $isCopy ? ' aria-hidden="true"' : '' ?>>
                <?php foreach ($items as $item): ?>
                    <li>
                        <span class="marquee__text"><?= e($item) ?></span>
                        <?= twinkle('marquee__star') ?>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php endforeach; ?>
    </div>
</div>
