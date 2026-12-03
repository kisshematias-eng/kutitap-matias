<?php
/**
 * Organisation-wide content.
 * Every string here is taken from the existing kutitap.org website unless it
 * is explicitly marked as a PLACEHOLDER. Edit this file to update copy site-wide.
 */
declare(strict_types=1);

function site(): array
{
    return [
        'name'         => 'Kutitap Collective',
        'shortName'    => 'Kutitap',
        'tagline'      => 'Talent development for live streamers and creators',
        'headline'     => 'Helping Filipino creators build careers that last.',
        'intro'        => 'Kutitap Collective trains live streamers and content creators, manages their careers and connects them with opportunities.',
        'motto'        => 'Sa Kutitap, ikaw ang bida.',
        'mottoEnglish' => "At Kutitap, you're the star.",
        'meaning'      => 'Kutitap means “to twinkle”.',
        'footerLine'   => 'Making sure your digital dreams become reality.',
        'experience'   => 'Over a year helping creators level up',

        'about' => [
            'heading'    => 'Your guide and partner in the digital world.',
            'paragraphs' => [
                'Kutitap Collective is a registered organisation that helps people grow in the digital space, with a focus on live streamers and content creators.',
                'Our mission is simple: to be your guide and partner on your digital journey and in leadership training.',
                'Kutitap means “to twinkle”. We look for the spark in every creator, then give them the skills, support and opportunities to shine.',
            ],
            'mission' => 'To be your guide and partner on your digital journey and in leadership training.',
        ],

        'email'   => 'hello@kutitap.org',
        // PLACEHOLDER: not published on the current website. Set to a string to show it.
        'phone'   => null,
        'address' => null,

        // PLACEHOLDER: no social media accounts are listed on the current website.
        // Add entries like ['label' => 'Facebook', 'href' => 'https://facebook.com/…']
        // and they appear in the footer and on the Contact page automatically.
        'socials' => [],

        'registrations' => [
            [
                'country'   => 'Philippines',
                'label'     => 'Registered in the Philippines',
                'body'      => 'Securities and Exchange Commission (SEC)',
                'linkLabel' => 'View SEC record',
                'href'      => 'https://cores.sec.gov.ph:3000/scan/qrcontent?guid=82d97b0c-c4b9-4966-b7f1-d883925c46fc',
            ],
            [
                'country'   => 'United Kingdom',
                'label'     => 'Registered in the United Kingdom',
                'body'      => 'Companies House',
                'linkLabel' => 'Company no. 15636941',
                'href'      => 'https://find-and-update.company-information.service.gov.uk/company/15636941',
            ],
        ],
        'legalLine' => 'Registered with the SEC (Philippines) and Companies House (UK, no. 15636941)',

        // The audiences listed in the existing sign-up form
        'audiences' => [
            'Streamer or content creator',
            'Brand or partner',
            'Parent or guardian',
            'Something else',
        ],
    ];
}

/** Main navigation. 'page' matches the $currentPage each page sets. */
function navigation(): array
{
    return [
        ['page' => 'home',       'href' => 'index.php',      'label' => 'Home'],
        ['page' => 'about',      'href' => 'about.php',      'label' => 'About'],
        ['page' => 'services',   'href' => 'services.php',   'label' => 'Services'],
        ['page' => 'programmes', 'href' => 'programmes.php', 'label' => 'Programmes'],
        ['page' => 'updates',    'href' => 'updates.php',    'label' => 'Events & Updates'],
        ['page' => 'contact',    'href' => 'contact.php',    'label' => 'Contact'],
    ];
}
