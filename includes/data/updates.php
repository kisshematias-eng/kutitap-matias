<?php
/**
 * Events and updates.
 *
 * No dated events are published on the current website, so events() is empty
 * and the site shows a designed "Abangan!" empty state. Add events like:
 *
 *   [
 *     'id'          => 'palooza-2027-01',
 *     'title'       => 'Weekend Palooza',
 *     'date'        => '2027-01-18',          // YYYY-MM-DD; past dates are hidden automatically
 *     'time'        => '2:00 PM',             // optional
 *     'location'    => 'Venue name, City',    // optional
 *     'description' => 'Short description.',  // optional
 *     'link'        => ['label' => 'Register', 'href' => 'https://…'], // optional
 *   ],
 */
declare(strict_types=1);

function events(): array
{
    return [];
}

/**
 * Announcements and programme news, drawn from existing site content.
 * Add 'date' => 'YYYY-MM-DD' to an item to show its date.
 */
function updates(): array
{
    return [
        [
            'id'       => 'new-website',
            'category' => 'Announcement',
            'title'    => 'A new home for Kutitap Collective',
            'body'     => 'Our full website is here. Sign up to hear first about workshops, events and news.',
            'link'     => ['label' => 'Get updates', 'href' => 'index.php#newsletter'],
        ],
        [
            'id'       => 'creator-applications',
            'category' => 'Applications',
            'title'    => 'Want to be our next creator?',
            'body'     => 'Get updates on applications. Who knows, you might be the next big thing.',
            'link'     => ['label' => 'Get application updates', 'href' => 'index.php#newsletter'],
        ],
        [
            'id'       => 'izar-internships',
            'category' => 'Programme news',
            'title'    => 'Internships and training with Izar Connect',
            'body'     => 'Internships and training, run with Izar Connect through the Izar Connect Institute.',
            'link'     => ['label' => 'About the programme', 'href' => programme_url('izar-connect-institute')],
        ],
        [
            'id'       => 'weekend-palooza',
            'category' => 'Community',
            'title'    => 'Weekend Palooza Initiative',
            'body'     => 'Events where creators learn, network and relax together. Think networking meets tambay.',
            'link'     => ['label' => 'About the programme', 'href' => programme_url('weekend-palooza-initiative')],
        ],
    ];
}

function update_categories(): array
{
    return ['All', 'Announcement', 'Applications', 'Programme news', 'Community'];
}
