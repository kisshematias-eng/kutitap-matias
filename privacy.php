<?php
require __DIR__ . '/includes/config.php';

$site            = site();
$pageTitle       = 'Privacy notice';
$pageDescription = 'How ' . $site['name'] . ' handles your personal information.';
require __DIR__ . '/includes/header.php';

partial('page-hero', ['eyebrow' => 'Legal', 'titleHtml' => 'Privacy notice']);
?>

<section class="bg-cream">
    <div class="container container--narrow pad-privacy">
        <?= pending_note('Kutitap’s privacy notice. The current website already publishes one at kutitap.org/privacy; carry that text over here, reviewed against how the newsletter and contact forms store data (see the storage folder).') ?>
        <p class="text-muted relaxed mt-10">
            Questions about your data? Email
            <a href="mailto:<?= e($site['email']) ?>" class="privacy-email"><?= e($site['email']) ?></a>.
        </p>
    </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
