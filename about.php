<?php
require __DIR__ . '/includes/config.php';

$site            = site();
$pageTitle       = 'About us';
$pageDescription = $site['about']['paragraphs'][0];
$currentPage     = 'about';
require __DIR__ . '/includes/header.php';

$pillars = [
    [
        'verb' => 'Train',
        'text' => 'The technical side of streaming, audience engagement, and preparation for media interviews and press conferences.',
        'href' => 'services.php#creator-training',
    ],
    [
        'verb' => 'Manage',
        'text' => 'We help turn your passion into a career: guidance, new opportunities, and a team in your corner at every step.',
        'href' => 'services.php#talent-management',
    ],
    [
        'verb' => 'Connect',
        'text' => 'We connect creators with opportunities, and with each other through activities to learn, network and unwind together.',
        'href' => 'services.php#events',
    ],
];

$audiences = [
    [
        'title' => 'Streamers & content creators',
        'text'  => 'Live streamers and content creators, whether you game, perform or entertain.',
        'href'  => 'contact.php?topic=creator',
        'cta'   => 'Tell us about yourself',
    ],
    [
        'title' => 'Brands & partners',
        'text'  => 'Interested in working with Kutitap or our creators? Partnership and collaboration enquiries are welcome.',
        'href'  => 'contact.php?topic=partnership',
        'cta'   => 'Start a conversation',
    ],
    [
        'title' => 'Parents & guardians',
        'text'  => 'Questions about our training, programmes or accommodation on behalf of a young creator? We’re happy to help.',
        'href'  => 'contact.php?topic=parent',
        'cta'   => 'Ask us a question',
    ],
];

$stats = [
    ['k' => 'Over a year', 'v' => 'helping creators level up'],
    ['k' => (string) count(programmes()), 'v' => 'programmes, one team'],
    ['k' => '2', 'v' => 'countries of registration: the Philippines and the UK'],
];

partial('page-hero', [
    'index'     => '02 / About',
    'eyebrow'   => 'About us',
    'titleHtml' => e($site['about']['heading']),
    'lead'      => $site['about']['paragraphs'][0],
]);
?>

<!-- Story -->
<section class="bg-cream">
    <div class="container pad-lg story">
        <div <?= reveal(0, 'story__image') ?>>
            <?= placeholder('Kutitap creators and team together, warm and candid', 'ink') ?>
        </div>
        <div class="story__text">
            <div <?= reveal() ?>><?= eyebrow('Our name') ?></div>
            <div <?= reveal(100) ?>>
                <p class="story__statement">
                    Kutitap means <em class="text-gold-deep">“to twinkle”.</em> We look for the spark in every creator.
                </p>
            </div>
            <div <?= reveal(200) ?>>
                <p class="lead mt-8">
                    …then give them the skills, support and opportunities to shine. <?= e($site['motto']) ?>
                    <span class="italic"><?= e($site['mottoEnglish']) ?></span>
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Mission, vision, values -->
<section aria-labelledby="mvv-title" class="bg-paper border-t-line">
    <div class="container pad-lg">
        <div <?= reveal() ?>>
            <?= eyebrow('What guides us') ?>
            <h2 id="mvv-title" class="heading-section mt-6">Mission, vision &amp; values.</h2>
        </div>
        <dl class="mvv mt-14">
            <div <?= reveal(0, 'mvv__row') ?>>
                <dt class="mvv__term">Mission</dt>
                <dd class="mvv__def mvv__def--statement"><?= e($site['about']['mission']) ?></dd>
            </div>
            <div <?= reveal(0, 'mvv__row') ?>>
                <dt class="mvv__term">Vision</dt>
                <dd class="mvv__def"><?= pending_note('Kutitap’s vision statement. It is not published on the current website.') ?></dd>
            </div>
            <div <?= reveal(0, 'mvv__row') ?>>
                <dt class="mvv__term">Values</dt>
                <dd class="mvv__def"><?= pending_note('Kutitap’s organisational values (for example, three to five short values with a line each).') ?></dd>
            </div>
        </dl>
    </div>
</section>

<!-- How we help -->
<section aria-labelledby="help-title" class="bg-ink grain">
    <div class="container pad-lg">
        <div <?= reveal(0, 'max-w-3xl') ?>>
            <?= eyebrow('How we help', 'light') ?>
            <h2 id="help-title" class="heading-section mt-6">We train, manage and <em class="text-sun">connect.</em></h2>
            <p class="lead text-cream-75 mt-6"><?= e($site['intro']) ?></p>
        </div>
        <div class="pillars mt-16">
            <?php foreach ($pillars as $i => $pillar): ?>
                <div <?= reveal($i * 120, 'pillars__item') ?>>
                    <span class="pillars__num">0<?= $i + 1 ?></span>
                    <h3 class="pillars__verb"><?= e($pillar['verb']) ?></h3>
                    <p class="pillars__text"><?= e($pillar['text']) ?></p>
                    <a href="<?= e($pillar['href']) ?>" class="arrow-link text-sun mt-6">
                        <span class="link-underline">Related service</span>
                        <?= icon('arrow-right', 'icon arrow-link__icon') ?>
                    </a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Community impact -->
<section aria-labelledby="impact-title" class="bg-cream">
    <div class="container pad-lg impact">
        <div <?= reveal(0, 'impact__head') ?>>
            <?= eyebrow('Community impact') ?>
            <h2 id="impact-title" class="heading-section mt-6">Helping creators level up.</h2>
        </div>
        <div class="impact__body">
            <dl class="stats">
                <?php foreach ($stats as $i => $stat): ?>
                    <div <?= reveal($i * 100, 'stats__item') ?>>
                        <dt class="stats__value"><?= e($stat['k']) ?></dt>
                        <dd class="stats__label"><?= e($stat['v']) ?></dd>
                    </div>
                <?php endforeach; ?>
            </dl>
            <div <?= reveal(300) ?>>
                <?= pending_note('verified impact figures and stories (for example creators trained, events held or opportunities secured). We only publish numbers Kutitap can stand behind.', 'light', 'mt-6') ?>
            </div>
        </div>
    </div>
</section>

<!-- Who we work with -->
<section aria-labelledby="audiences-title" class="bg-paper border-t-line">
    <div class="container pad-lg">
        <div <?= reveal() ?>>
            <?= eyebrow('Who we work with') ?>
            <h2 id="audiences-title" class="heading-section max-w-3xl mt-6">A partner for creators, and the people around them.</h2>
        </div>
        <div class="audiences mt-14">
            <?php foreach ($audiences as $i => $audience): ?>
                <div <?= reveal($i * 100, 'audience-card') ?>>
                    <?= twinkle('audience-card__star') ?>
                    <h3 class="audience-card__title"><?= e($audience['title']) ?></h3>
                    <p class="audience-card__text"><?= e($audience['text']) ?></p>
                    <a href="<?= e($audience['href']) ?>" class="arrow-link mt-8">
                        <span class="link-underline"><?= e($audience['cta']) ?></span>
                        <?= icon('arrow-right', 'icon') ?>
                    </a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- People -->
<section aria-labelledby="team-title" class="bg-cream">
    <div class="container pad-lg">
        <div class="team-head">
            <div <?= reveal(0, 'team-head__main') ?>>
                <?= eyebrow('The people behind Kutitap') ?>
                <h2 id="team-title" class="heading-section mt-6">A team in your corner.</h2>
            </div>
            <div <?= reveal(100, 'team-head__side') ?>>
                <?= pending_note('names, roles, photos and short bios for the Kutitap team. None are published on the current website.') ?>
            </div>
        </div>
        <ul class="team mt-14">
            <?php for ($n = 1; $n <= 4; $n++): ?>
                <li <?= reveal(($n - 1) * 80) ?>>
                    <div class="team__photo grain"><?= icon('user-round', 'icon team__icon') ?></div>
                    <p class="team__name">Team member <?= $n ?></p>
                    <p class="team__role">Name and role to be supplied</p>
                </li>
            <?php endfor; ?>
        </ul>
    </div>
</section>

<?php
partial('registration-strip');
partial('cta-band', [
    'title'     => 'Let’s grow together.',
    'text'      => 'Whether you’re a creator, a brand or a partner, we’d love to hear from you.',
    'primary'   => ['label' => 'Get in touch', 'href' => 'contact.php'],
    'secondary' => ['label' => 'Explore programmes', 'href' => 'programmes.php'],
]);

require __DIR__ . '/includes/footer.php';
