<?php
/**
 * Upcoming events, or a designed "Abangan!" empty state while none are announced.
 * Optional variable: $limit (number of events to show).
 */
$today    = date('Y-m-d');
$upcoming = array_values(array_filter(events(), fn(array $event): bool => $event['date'] >= $today));
usort($upcoming, fn(array $a, array $b): int => strcmp($a['date'], $b['date']));
if (!empty($limit)) {
    $upcoming = array_slice($upcoming, 0, $limit);
}
?>
<?php if (!$upcoming): ?>
    <div class="events-empty grain">
        <?= twinkle('events-empty__star animate-spin-slow') ?>
        <?= icon('calendar-days', 'icon events-empty__icon') ?>
        <p class="events-empty__title">Abangan!</p>
        <p class="events-empty__text">
            No upcoming events have been announced yet. Leave your email to hear first about workshops, events and meet-ups.
        </p>
        <?= button('Notify me', 'index.php#newsletter', 'primary', 'mt-8') ?>
    </div>
<?php else: ?>
    <ul class="events-list">
        <?php foreach ($upcoming as $event): ?>
            <li class="event">
                <time datetime="<?= e($event['date']) ?>" class="event__date">
                    <span class="event__day"><?= e(format_date($event['date'], 'j')) ?></span>
                    <span class="event__month"><?= e(format_date($event['date'], 'M Y')) ?></span>
                </time>
                <div>
                    <h3 class="event__title"><?= e($event['title']) ?></h3>
                    <?php if (!empty($event['time']) || !empty($event['location'])): ?>
                        <p class="event__meta">
                            <?php if (!empty($event['time'])): ?><span><?= e($event['time']) ?></span><?php endif; ?>
                            <?php if (!empty($event['location'])): ?>
                                <span class="event__location"><?= icon('map-pin', 'icon icon--xs') ?><?= e($event['location']) ?></span>
                            <?php endif; ?>
                        </p>
                    <?php endif; ?>
                    <?php if (!empty($event['description'])): ?>
                        <p class="event__desc"><?= e($event['description']) ?></p>
                    <?php endif; ?>
                    <?php if (!empty($event['link'])): ?>
                        <?= button($event['link']['label'], $event['link']['href'], 'outline', 'btn--xs mt-4') ?>
                    <?php endif; ?>
                </div>
            </li>
        <?php endforeach; ?>
    </ul>
<?php endif; ?>
