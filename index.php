<?php
require __DIR__ . '/includes/config.php';

$currentPage = 'home';
require __DIR__ . '/includes/header.php';

$site = site();
?>

<!-- ───────────── HERO: the night sky where every creator twinkles ───────────── -->
<section class="hero grain">
    <?= starfield() ?>
    <div class="hero__glow" aria-hidden="true"></div>
    <div class="container hero__inner">
        <div class="hero__grid">
            <div class="hero__main">
                <div <?= reveal() ?>><?= eyebrow($site['tagline'], 'light') ?></div>
                <div <?= reveal(120) ?>>
                    <h1 class="hero__title">
                        Helping Filipino creators build careers that
                        <em class="hero__accent">last.<?= twinkle('hero__star animate-twinkle') ?></em>
                    </h1>
                </div>
                <div <?= reveal(240) ?>>
                    <p class="hero__lead"><?= e($site['intro']) ?></p>
                </div>
                <div <?= reveal(360, 'btn-row mt-10') ?>>
                    <?= button('Get updates', '#newsletter', 'primary') ?>
                    <?= button('Our services', 'services.php', 'outline-light') ?>
                </div>
            </div>

            <div <?= reveal(480, 'hero__aside') ?>>
                <figure class="hero__motto">
                    <blockquote><?= e($site['motto']) ?></blockquote>
                    <figcaption><?= e($site['mottoEnglish'] . ' ' . $site['meaning']) ?></figcaption>
                </figure>
            </div>
        </div>

        <div class="hero__footer">
            <span>Registered in the Philippines &amp; the UK</span>
            <a href="#intro" class="hero__scroll">
                Scroll <?= icon('arrow-down', 'icon') ?>
            </a>
        </div>
    </div>
</section>

<!-- ───────────── TICKER ───────────── -->
<?php partial('marquee', ['items' => array_column(services(), 'title')]); ?>

<!-- ───────────── INTRO: dictionary entry + about ───────────── -->
<section id="intro" class="bg-cream">
    <div class="container pad-xl intro">
        <div <?= reveal(0, 'intro__card-wrap') ?>>
            <div class="dictionary-card">
                <p class="label-caps text-gold-deep">Filipino</p>
                <p class="dictionary-card__word">ku·ti·tap</p>
                <p class="dictionary-card__meaning">to twinkle.</p>
                <p class="dictionary-card__text">
                    We look for the spark in every creator, then give them the skills, support and opportunities to shine.
                </p>
                <?= twinkle('dictionary-card__star animate-twinkle') ?>
            </div>
        </div>

        <div class="intro__text">
            <div <?= reveal() ?>><?= eyebrow('About us') ?></div>
            <div <?= reveal(100) ?>>
                <h2 class="heading-section mt-6"><?= e($site['about']['heading']) ?></h2>
            </div>
            <div <?= reveal(200) ?>>
                <p class="lead mt-8"><?= e($site['about']['paragraphs'][0]) ?></p>
                <p class="lead mt-5"><?= e($site['about']['paragraphs'][1]) ?></p>
            </div>
            <div <?= reveal(300, 'verbs mt-10') ?>>
                <?php foreach (['Train', 'Manage', 'Connect'] as $i => $verb): ?>
                    <div class="verbs__item">
                        <span class="verbs__num">0<?= $i + 1 ?></span>
                        <p class="verbs__word"><?= $verb ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
            <div <?= reveal(400) ?>>
                <a href="about.php" class="arrow-link arrow-link--base mt-8">
                    <span class="link-underline">More about Kutitap</span>
                    <?= icon('arrow-right', 'icon arrow-link__icon') ?>
                </a>
            </div>
        </div>
    </div>
</section>

<?php partial('registration-strip'); ?>

<!-- ───────────── SERVICES ───────────── -->
<section aria-labelledby="services-title" class="bg-cream">
    <div class="container pad-xl">
        <div class="section-head">
            <div class="max-w-2xl">
                <div <?= reveal() ?>><?= eyebrow('What we do') ?></div>
                <div <?= reveal(100) ?>>
                    <h2 id="services-title" class="heading-section mt-6">Support at every stage of a creator’s career.</h2>
                </div>
            </div>
            <div <?= reveal(200) ?>><?= button('All services', 'services.php', 'outline') ?></div>
        </div>
        <?php partial('services-index'); ?>
    </div>
</section>

<!-- ───────────── PROGRAMMES ───────────── -->
<section aria-labelledby="programmes-title" class="bg-ink grain">
    <div class="container pad-xl">
        <div class="split-head">
            <div class="split-head__main">
                <div <?= reveal() ?>><?= eyebrow('Our programmes', 'light') ?></div>
                <div <?= reveal(100) ?>>
                    <h2 id="programmes-title" class="heading-section-lg mt-6">Many names, <em class="text-sun">one mission.</em></h2>
                </div>
            </div>
            <div <?= reveal(200, 'split-head__side') ?>>
                <p class="lead text-cream-75"><?= e(programmes_intro()) ?></p>
            </div>
        </div>
        <div <?= reveal(150) ?>>
            <?php partial('programmes-explorer'); ?>
        </div>
    </div>
</section>

<!-- ───────────── EVENTS & UPDATES ───────────── -->
<section aria-labelledby="updates-title" class="bg-paper">
    <div class="container pad-xl">
        <div class="section-head">
            <div>
                <div <?= reveal() ?>><?= eyebrow('Events & updates') ?></div>
                <div <?= reveal(100) ?>>
                    <h2 id="updates-title" class="heading-section mt-6">On the horizon.</h2>
                </div>
            </div>
            <div <?= reveal(200) ?>><?= button('All events & updates', 'updates.php', 'outline') ?></div>
        </div>

        <div class="home-updates">
            <div <?= reveal(0, 'home-updates__events') ?>>
                <h3 class="label-caps text-muted mb-5">Upcoming events</h3>
                <?php partial('events-list', ['limit' => 3]); ?>
            </div>
            <div <?= reveal(150, 'home-updates__latest') ?>>
                <h3 class="label-caps text-muted mb-5">Latest</h3>
                <div class="rule-top">
                    <?php foreach (array_slice(updates(), 0, 3) as $update): ?>
                        <?php partial('update-item', ['update' => $update, 'headingLevel' => 4]); ?>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>
</section>

<?php partial('cta-band'); ?>
<?php partial('newsletter', ['returnPage' => 'index.php']); ?>

<?php require __DIR__ . '/includes/footer.php'; ?>
