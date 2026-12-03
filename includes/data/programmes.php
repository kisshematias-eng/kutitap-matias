<?php
/**
 * Programmes ("Many names, one mission.").
 * Programmes without a description (null) show a clearly labelled placeholder.
 * Optional keys: 'details' (extra paragraphs on the programme page) and
 * 'online' (shop and social links, each ['label' => …, 'href' => …]).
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
            // Source: https://izarconnect.com/houseofgtk/
            'slug'        => 'alliance-de-gtk',
            'name'        => 'Alliance de GTK',
            'focus'       => 'Streamer consulting & growth',
            'description' => 'House of GTK: a boutique non-profit collective that helps streamers sharpen their content, run smooth streams and grow.',
            'details'     => [
                'House of GTK began with a simple wish: to see streamers soar to new heights. It is not an everyday streaming consultancy, but a small non-profit collective devoted to lifting streamers up.',
                'Its main work is advising streamers on their programme content, whether that is gaming, creative work or simply being themselves, and organising streams so they run smoothly from start to finish.',
                'It also supports personal development, from building confidence to mastering audience engagement, with a touch of European charm. Think of it as a home for your growth as a streamer.',
            ],
            'link'        => ['label' => 'Visit House of GTK', 'href' => 'https://izarconnect.com/houseofgtk/#mw9DiG4JA3mc_mw9DiG4JA3mc'],
            'online'      => [
                ['label' => 'Kumu', 'href' => 'https://kumu.live/gtk'],
                ['label' => 'Facebook', 'href' => 'https://www.facebook.com/houseofGTK'],
                ['label' => 'Instagram', 'href' => 'https://www.instagram.com/houseofGTK'],
            ],
            'relatedServices' => ['content-creation', 'creator-training'],
        ],
        ['slug' => 'homing-heroes-mission',     'name' => 'Homing Heroes Mission',     'focus' => null, 'description' => null, 'link' => null, 'relatedServices' => []],
        ['slug' => 'elite-media-mentors-guild', 'name' => 'Elite Media Mentors Guild', 'focus' => null, 'description' => null, 'link' => null, 'relatedServices' => []],
        [
            // Source: https://izarconnect.com/kutitap/mothertony/
            'slug'        => 'mother-tony-initiative',
            'name'        => 'Mother Tony Initiative',
            'focus'       => 'Online store',
            'description' => 'Mother Tony’s Store: the fun-loving online shop of Kutitap Collective, selling household and personal items.',
            'details'     => [
                'Mother Tony’s Store is the fun-loving arm of Kutitap Collective Limited: a vibrant new e-commerce shop specialising in general household and personal items.',
                'The team believes shopping should be a delight, so they put humour into everything they do and make sure customers enjoy every moment spent browsing.',
            ],
            'link'        => ['label' => 'Visit Mother Tony’s Store', 'href' => 'https://izarconnect.com/kutitap/mothertony/'],
            'online'      => [
                ['label' => 'Shopee', 'href' => 'https://shopee.ph/mothertony'],
                ['label' => 'Facebook', 'href' => 'https://www.facebook.com/mothertony'],
            ],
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
