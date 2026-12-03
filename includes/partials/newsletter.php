<?php
/**
 * Newsletter sign-up ("Abangan!"). Posts to newsletter.php, which saves the
 * address to storage/newsletter-signups.csv and redirects back here.
 * Variable: $returnPage (the page to come back to, e.g. 'index.php').
 */
$site       = site();
$returnPage = $returnPage ?? 'index.php';
$flash      = flash_get('newsletter') ?? [];
$status     = $flash['status'] ?? 'idle';      // idle | success | error | failed
$email      = $flash['email'] ?? '';
$role       = $flash['role'] ?? $site['audiences'][0];
$emailError = $status === 'error' ? ($flash['message'] ?? null) : null;
?>
<section id="newsletter" aria-labelledby="newsletter-title" class="newsletter grain">
    <?= starfield('starfield--dim') ?>
    <div class="container newsletter__inner">
        <div class="newsletter__intro">
            <?= eyebrow('Stay in the loop', 'light') ?>
            <h2 id="newsletter-title" class="heading-section-lg mt-6">
                <em class="text-sun">Abangan!</em> Be the first to know.
            </h2>
            <p class="newsletter__lead">
                Leave your email to hear first about workshops, events and creator applications. Who knows, you might be the next big thing.
            </p>
        </div>

        <div class="newsletter__side">
            <?php if ($status === 'success'): ?>
                <div role="status" class="newsletter__success">
                    <?= twinkle('newsletter__success-star animate-twinkle') ?>
                    <p class="newsletter__success-title">Salamat! You’re on the list.</p>
                    <p class="newsletter__success-text">We’ll send updates to <strong><?= e($email) ?></strong>.</p>
                </div>
            <?php else: ?>
                <form method="post" action="newsletter.php" novalidate class="newsletter__form" data-newsletter-form>
                    <?= csrf_field() ?>
                    <input type="hidden" name="return" value="<?= e($returnPage) ?>">

                    <div>
                        <label for="newsletter-email" class="newsletter__label">Email address</label>
                        <input id="newsletter-email" name="email" type="email" autocomplete="email" required
                               value="<?= e($email) ?>" placeholder="you@example.com"
                               class="newsletter__input"
                               aria-invalid="<?= $emailError ? 'true' : 'false' ?>"
                               aria-describedby="newsletter-email-error">
                        <?= field_error('newsletter-email', $emailError, 'newsletter__error') ?>
                    </div>

                    <div class="mt-7">
                        <label for="newsletter-role" class="newsletter__label">I’m interested as a</label>
                        <select id="newsletter-role" name="role" class="newsletter__input newsletter__select">
                            <?php foreach ($site['audiences'] as $audience): ?>
                                <option<?= $audience === $role ? ' selected' : '' ?>><?= e($audience) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>

                    <?= honeypot_field() ?>

                    <?php if ($status === 'failed'): ?>
                        <p role="alert" class="newsletter__failed">
                            <?= e($flash['message'] ?? 'Sorry, something went wrong. Please try again, or email us at ' . $site['email'] . '.') ?>
                        </p>
                    <?php endif; ?>

                    <button type="submit" class="btn btn--primary btn--block mt-8" data-submit>
                        <span data-submit-label data-busy-text="Signing you up…">Keep me updated</span>
                        <span data-icon-idle><?= icon('arrow-right', 'icon btn__icon') ?></span>
                        <span data-icon-busy hidden><?= icon('loader-circle', 'icon animate-spin') ?></span>
                    </button>
                    <p class="newsletter__note">
                        We’ll only email you about Kutitap news.
                        <a href="privacy.php" class="link-underline">Privacy notice</a>
                    </p>
                </form>
            <?php endif; ?>
        </div>
    </div>
</section>
