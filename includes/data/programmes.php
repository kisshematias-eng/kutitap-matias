<?php
/**
 * Programmes ("Many names, one mission.").
 * Only Izar Connect Institute and Weekend Palooza Initiative have descriptions
 * on the existing website. The others are listed by name only, so their
 * description is null and the page shows a clearly labelled placeholder.
 */
declare(strict_types=1);

function programmes_intro(): string
{
    return 'You may know us through one of these programmes. They share the same team and the same goal: to help you grow.';
}

function programmes(): array
{
    return [
        [
            'slug'        => 'izar-connect-institute',
            'name'        => 'Izar Connect Institute',
            'focus'       => 'Internships & training',
            'description' => 'Internships and training, run with Izar Connect.',
            'link'        => ['label' => 'Internships with Izar Connect', 'href' => 'https://izarconnect.com/jointinternship/'],
            'relatedServices' => ['creator-training'],
        ],
        [
            'slug'        => 'weekend-palooza-initiative',
            'name'        => 'Weekend Palooza Initiative',
            'focus'       => 'Events & community',
            'description' => 'Events where creators learn, network and relax together.',
            'link'        => null,
            'relatedServices' => ['events'],
        ],
        [
            'slug'        => 'alliance-de-gtk',
            'name'        => 'Alliance de GTK',
            'focus'       => null,
            'description' => null,
            'link'        => ['label' => 'Visit House of GTK', 'href' => 'https://izarconnect.com/houseofgtk/#mw9DiG4JA3mc_mw9DiG4JA3mc'],
            'relatedServices' => [],
        ],
        ['slug' => 'homing-heroes-mission',     'name' => 'Homing Heroes Mission',     'focus' => null, 'description' => null, 'link' => null, 'relatedServices' => []],
        ['slug' => 'elite-media-mentors-guild', 'name' => 'Elite Media Mentors Guild', 'focus' => null, 'description' => null, 'link' => null, 'relatedServices' => []],
        [
            'slug'        => 'mother-tony-initiative',
            'name'        => 'Mother Tony Initiative',
            'focus'       => null,
            'description' => null,
            'link'        => ['label' => 'Visit the Mother Tony Initiative page', 'href' => 'https://izarconnect.com/kutitap/mothertony/'],
            'relatedServices' => [],
        ],
    ];
}

/** Position of a programme in the list, or null if the slug is unknown. */
function programme_index(string $slug): ?int
{
    foreach (programmes() as $i => $programme) {
        if ($programme['slug'] === $slug) {
            return $i;
        }
    }
    return null;
}
