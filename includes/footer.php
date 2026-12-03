<?php
/**
 * Shared page footer. Closes <main> (opened in header.php) and loads the JavaScript.
 */
declare(strict_types=1);

$site = site();
?>
</main>

<footer class="site-footer grain">
    <div class="container site-footer__inner">
        <!-- Closing statement -->
        <div class="site-footer__statement">
            <div>
                <p class="heading-band">Sa Kutitap, <em class="text-sun">ikaw ang bida.</em></p>
                <p class="site-footer__motto-en"><?= e($site['mottoEnglish']) ?></p>
            </div>
            <div class="site-footer__cta">
                <?= button('Work with us', 'contact.php', 'primary') ?>
            </div>
        </div>

        <!-- Link columns -->
        <div class="site-footer__cols">
            <div class="site-footer__brand">
                <?= logo() ?>
                <p class="site-footer__about"><?= e($site['footerLine'] . ' ' . $site['motto']) ?></p>
            </div>

            <nav aria-label="Footer" class="site-footer__col-sm">
                <h2 class="site-footer__heading">Explore</h2>
                <ul class="site-footer__list">
                    <?php foreach (navigation() as $item): ?>
                        <li><a href="<?= e($item['href']) ?>" class="link-underline"><?= e($item['label']) ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </nav>

            <div class="site-footer__col">
                <h2 class="site-footer__heading">Programmes</h2>
                <ul class="site-footer__list">
                    <?php foreach (programmes() as $programme): ?>
                        <li><a href="<?= e(programme_url($programme['slug'])) ?>" class="link-underline"><?= e($programme['name']) ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <div class="site-footer__col">
                <h2 class="site-footer__heading">Contact</h2>
                <ul class="site-footer__list">
                    <li>
                        <a href="mailto:<?= e($site['email']) ?>" class="site-footer__icon-link">
                            <?= icon('mail', 'icon') ?>
                            <span class="link-underline"><?= e($site['email']) ?></span>
                        </a>
                    </li>
                    <li>
                        <a href="https://izarconnect.com/jointinternship/" target="_blank" rel="noopener noreferrer" class="site-footer__icon-link">
                            <span class="link-underline">Internships with Izar Connect</span>
                            <?= icon('arrow-up-right', 'icon icon--xs') ?>
                            <span class="sr-only">(opens in a new tab)</span>
                        </a>
                    </li>
                    <?php foreach ($site['socials'] as $social): ?>
                        <li>
                            <a href="<?= e($social['href']) ?>" target="_blank" rel="noopener noreferrer" class="link-underline"><?= e($social['label']) ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>
        </div>

        <div class="site-footer__legal">
            <p><?= e($site['legalLine']) ?></p>
            <p class="site-footer__legal-links">
                <a href="privacy.php" class="link-underline">Privacy notice</a>
                <span>&copy; <?= date('Y') ?> <?= e($site['name']) ?></span>
            </p>
        </div>
    </div>

    <!-- Oversized outlined wordmark -->
    <div class="site-footer__wordmark" aria-hidden="true">
        <p class="text-outline">Kutitap</p>
        <?= twinkle('site-footer__wordmark-star animate-twinkle') ?>
    </div>
</footer>

<script src="assets/js/main.js" defer></script>
</body>
</html>
