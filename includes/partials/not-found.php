<?php /** "Page not found" content, used by 404.php and programme.php. */ ?>
<section class="not-found grain">
    <?= starfield() ?>
    <div class="container not-found__inner">
        <p class="not-found__code">404</p>
        <h1 class="not-found__title">This star hasn’t appeared yet.</h1>
        <p class="not-found__text">The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.</p>
        <div class="btn-row mt-10">
            <?= button('Back to home', 'index.php', 'primary') ?>
            <?= button('Contact us', 'contact.php', 'outline-light') ?>
        </div>
    </div>
</section>
