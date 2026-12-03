<?php
/**
 * Contact & partnership page with a working PHP form.
 *
 * Flow: GET shows the form (pre-filled from ?topic= and ?programme=).
 *       POST checks the CSRF token, honeypot and rate limit, validates,
 *       saves the message to storage/contact-messages.csv, emails it
 *       when MAIL_ENABLED is true, then redirects to contact.php?sent=1
 *       (so refreshing the page cannot send the message twice).
 */
require __DIR__ . '/includes/config.php';

$site   = site();
$topics = contact_topics();

$values = [
    'name'         => '',
    'email'        => '',
    'topic'        => '',
    'organisation' => '',
    'message'      => '',
    'consent'      => false,
];
$errors    = [];
$formError = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $values = [
        'name'         => clean_line($_POST['name'] ?? ''),
        'email'        => clean_line($_POST['email'] ?? '', 254),
        'topic'        => clean_line($_POST['topic'] ?? '', 40),
        'organisation' => clean_line($_POST['organisation'] ?? ''),
        'message'      => clean_text($_POST['message'] ?? ''),
        'consent'      => isset($_POST['consent']),
    ];

    if (!verify_csrf($_POST['csrf_token'] ?? null)) {
        $formError = 'Your session expired, so your message wasn’t sent. Please send it again.';
    } elseif (clean_line($_POST['website'] ?? '') !== '') {
        // Honeypot filled in: almost certainly a bot. Pretend it worked and store nothing.
        flash_set('contact', ['name' => $values['name'], 'email' => $values['email']]);
        redirect('contact.php?sent=1');
    } else {
        $errors = validate_contact($values);

        if (!$errors && is_rate_limited('contact')) {
            $formError = 'You’ve just sent a message. Please wait ' . FORM_COOLDOWN_SECONDS . ' seconds before sending another.';
        } elseif (!$errors) {
            if (!in_array($values['topic'], ORG_TOPICS, true)) {
                $values['organisation'] = '';
            }

            $saved = save_csv_row(
                'contact-messages.csv',
                ['Received', 'Name', 'Email', 'Topic', 'Organisation', 'Message'],
                [date('Y-m-d H:i:s'), $values['name'], $values['email'], $topics[$values['topic']], $values['organisation'], trim($values['message'])]
            );
            $mailed = MAIL_ENABLED && send_contact_email($values);

            if ($saved || $mailed) {
                mark_submitted('contact');
                flash_set('contact', ['name' => $values['name'], 'email' => $values['email']]);
                redirect('contact.php?sent=1');
            }
            $formError = 'Sorry, your message couldn’t be sent. Please try again, or email us at ' . $site['email'] . '.';
        }
    }
} else {
    // Pre-fill from links such as contact.php?topic=partnership or ?topic=programme&programme=<slug>
    $topic = $_GET['topic'] ?? '';
    if (is_string($topic) && array_key_exists($topic, $topics)) {
        $values['topic'] = $topic;
    }
    $programmeIndex = is_string($_GET['programme'] ?? null) ? programme_index($_GET['programme']) : null;
    if ($programmeIndex !== null) {
        $values['message'] = 'I’d like to know more about ' . programmes()[$programmeIndex]['name'] . ".\n\n";
    }
}

$sent = isset($_GET['sent']) ? flash_get('contact') : null;

$showOrganisation = in_array($values['topic'], ORG_TOPICS, true);
$messageCount     = mb_strlen(trim($values['message']));
$fieldOrder       = ['name', 'email', 'topic', 'message', 'consent'];

/** aria-invalid value for a field. */
$invalid = fn(string $field): string => isset($errors[$field]) ? 'true' : 'false';

$pageTitle       = 'Contact';
$pageDescription = 'Contact Kutitap Collective about creator services, programmes, partnerships and collaborations. Email ' . $site['email'] . '.';
$currentPage     = 'contact';
require __DIR__ . '/includes/header.php';

partial('page-hero', [
    'index'     => '06 / Contact',
    'eyebrow'   => 'Contact',
    'titleHtml' => 'Let’s make you <em class="text-gold-deep">shine.</em>',
    'lead'      => 'Questions about our services or programmes, partnership ideas or press enquiries: we’d love to hear from you.',
]);
?>

<section class="bg-cream">
    <div class="container pad-md contact-layout">
        <!-- Contact details -->
        <aside class="contact-layout__aside">
            <div <?= reveal() ?>>
                <h2 class="contact-heading"><?= icon('mail', 'icon') ?> Email</h2>
                <a href="mailto:<?= e($site['email']) ?>" class="contact-email link-underline"><?= e($site['email']) ?></a>
                <?php if ($site['phone']): ?><p class="contact-phone"><?= e($site['phone']) ?></p><?php endif; ?>
                <?php if ($site['address']): ?><address class="contact-address"><?= e($site['address']) ?></address><?php endif; ?>
            </div>

            <div <?= reveal(100, 'contact-block') ?>>
                <h2 class="contact-heading"><?= icon('handshake', 'icon') ?> Partnerships &amp; collaboration</h2>
                <p class="contact-block__title">Brands, organisations and partners.</p>
                <p class="text-muted relaxed mt-3">
                    Interested in collaborating with Kutitap or our creators? Choose “Partnership or collaboration” in the form, or email us directly.
                </p>
                <a href="mailto:<?= e($site['email']) ?>?subject=<?= rawurlencode('Partnership enquiry') ?>" class="arrow-link mt-4">
                    <span class="link-underline">Email a partnership enquiry</span>
                    <?= icon('arrow-up-right', 'icon') ?>
                </a>
            </div>

            <div <?= reveal(200, 'contact-block') ?>>
                <h2 class="contact-heading"><?= icon('share-2', 'icon') ?> Social media</h2>
                <?php if ($site['socials']): ?>
                    <ul class="social-list">
                        <?php foreach ($site['socials'] as $social): ?>
                            <li><a href="<?= e($social['href']) ?>" target="_blank" rel="noopener noreferrer" class="social-list__link"><?= e($social['label']) ?></a></li>
                        <?php endforeach; ?>
                    </ul>
                <?php else: ?>
                    <?= pending_note('links to Kutitap’s official social media accounts. Add them in <code>includes/data/site.php</code>.', 'light', 'mt-4') ?>
                <?php endif; ?>
            </div>

            <div <?= reveal(300, 'contact-block contact-block--small') ?>>
                <h2 class="contact-heading">Registered organisation</h2>
                <ul class="contact-regs">
                    <?php foreach ($site['registrations'] as $registration): ?>
                        <li>
                            <a href="<?= e($registration['href']) ?>" target="_blank" rel="noopener noreferrer">
                                <span class="link-underline"><?= e($registration['label'] . ' · ' . $registration['linkLabel']) ?></span>
                                <?= icon('arrow-up-right', 'icon icon--xs') ?>
                                <span class="sr-only">(opens in a new tab)</span>
                            </a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>
        </aside>

        <!-- Form -->
        <div <?= reveal(150, 'contact-layout__form') ?>>
            <h2 class="sr-only">Send us a message</h2>

            <?php if ($sent): ?>
                <div role="status" class="contact-card contact-success">
                    <?= twinkle('contact-success__star animate-twinkle') ?>
                    <h2 class="contact-success__title">Salamat, <?= e(explode(' ', trim($sent['name']))[0]) ?>!</h2>
                    <p class="lead mt-4">
                        Thanks for reaching out. We’ll reply to <strong class="text-ink"><?= e($sent['email']) ?></strong> as soon as we can.
                    </p>
                    <?= button('Back to home', 'index.php', 'outline', 'mt-8') ?>
                </div>
            <?php else: ?>
                <form method="post" action="contact.php" novalidate class="contact-card" aria-describedby="contact-required" data-contact-form>
                    <?= csrf_field() ?>
                    <p id="contact-required" class="text-sm text-muted">
                        Fields marked <span class="text-gold-deep">*</span> are required.
                    </p>

                    <?php if ($formError): ?>
                        <p role="alert" class="form-alert mt-6"><?= e($formError) ?></p>
                    <?php endif; ?>

                    <!-- Error summary: filled in by PHP after a submit, and kept up to date by JavaScript -->
                    <div class="error-summary mt-6" tabindex="-1" role="alert" data-error-summary<?= $errors ? '' : ' hidden' ?>>
                        <p class="error-summary__title">
                            <?= icon('circle-alert', 'icon icon--md') ?>
                            <span data-error-summary-title>Please check <?= count($errors) === 1 ? 'this field' : 'these ' . count($errors) . ' fields' ?>:</span>
                        </p>
                        <ul class="error-summary__list" data-error-summary-list>
                            <?php foreach ($fieldOrder as $field): ?>
                                <?php if (isset($errors[$field])): ?>
                                    <li><a href="#contact-<?= $field ?>"><?= e($errors[$field]) ?></a></li>
                                <?php endif; ?>
                            <?php endforeach; ?>
                        </ul>
                    </div>

                    <div class="form-grid">
                        <div class="field">
                            <label for="contact-name" class="field__label">
                                <span>Your name<span class="req" aria-hidden="true"> *</span></span>
                            </label>
                            <input id="contact-name" name="name" type="text" autocomplete="name" required
                                   value="<?= e($values['name']) ?>" class="field__input"
                                   aria-invalid="<?= $invalid('name') ?>" aria-describedby="contact-name-error">
                            <?= field_error('contact-name', $errors['name'] ?? null) ?>
                        </div>

                        <div class="field">
                            <label for="contact-email" class="field__label">
                                <span>Email address<span class="req" aria-hidden="true"> *</span></span>
                            </label>
                            <input id="contact-email" name="email" type="email" autocomplete="email" required
                                   value="<?= e($values['email']) ?>" class="field__input"
                                   aria-invalid="<?= $invalid('email') ?>" aria-describedby="contact-email-error">
                            <?= field_error('contact-email', $errors['email'] ?? null) ?>
                        </div>

                        <div class="field field--full">
                            <label for="contact-topic" class="field__label">
                                <span>What is this about?<span class="req" aria-hidden="true"> *</span></span>
                            </label>
                            <select id="contact-topic" name="topic" required class="field__input field__select"
                                    aria-invalid="<?= $invalid('topic') ?>" aria-describedby="contact-topic-error">
                                <option value="">Choose a topic…</option>
                                <?php foreach ($topics as $value => $label): ?>
                                    <option value="<?= e($value) ?>"<?= $values['topic'] === $value ? ' selected' : '' ?>><?= e($label) ?></option>
                                <?php endforeach; ?>
                            </select>
                            <?= field_error('contact-topic', $errors['topic'] ?? null) ?>
                        </div>

                        <!-- Only relevant for partnership, brand and media topics (JavaScript hides it otherwise) -->
                        <div class="field field--full<?= $showOrganisation ? '' : ' is-collapsed' ?>" data-org-field>
                            <label for="contact-organisation" class="field__label">
                                <span>Organisation or brand</span>
                                <span class="field__optional">Optional</span>
                            </label>
                            <input id="contact-organisation" name="organisation" type="text" autocomplete="organization"
                                   value="<?= e($values['organisation']) ?>" class="field__input">
                        </div>

                        <div class="field field--full">
                            <label for="contact-message" class="field__label">
                                <span>Message<span class="req" aria-hidden="true"> *</span></span>
                            </label>
                            <p id="contact-message-hint" class="field__hint" data-message-count>
                                <?= $messageCount ?> / 3,000 characters (minimum 20)
                            </p>
                            <textarea id="contact-message" name="message" rows="6" required class="field__input field__textarea"
                                      aria-invalid="<?= $invalid('message') ?>"
                                      aria-describedby="contact-message-hint contact-message-error"><?= e($values['message']) ?></textarea>
                            <?= field_error('contact-message', $errors['message'] ?? null) ?>
                        </div>

                        <div class="field field--full">
                            <label for="contact-consent" class="consent">
                                <input id="contact-consent" name="consent" type="checkbox" value="1" required
                                       class="consent__box"<?= $values['consent'] ? ' checked' : '' ?>
                                       aria-invalid="<?= $invalid('consent') ?>" aria-describedby="contact-consent-error">
                                <span>
                                    I agree that Kutitap Collective may use these details to reply to my enquiry.
                                    See our <a href="privacy.php" class="underline">privacy notice</a>.
                                    <span class="req" aria-hidden="true">*</span>
                                </span>
                            </label>
                            <?= field_error('contact-consent', $errors['consent'] ?? null) ?>
                        </div>

                        <?= honeypot_field() ?>
                    </div>

                    <button type="submit" class="btn btn--dark btn--submit mt-10" data-submit>
                        <span data-submit-label data-busy-text="Sending…">Send message</span>
                        <span data-icon-idle><?= icon('send', 'icon btn__icon') ?></span>
                        <span data-icon-busy hidden><?= icon('loader-circle', 'icon animate-spin') ?></span>
                    </button>
                </form>
            <?php endif; ?>
        </div>
    </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
