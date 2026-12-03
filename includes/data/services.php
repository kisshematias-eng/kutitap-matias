<?php
/**
 * Services.
 * Descriptions and "covers" points are drawn from the existing kutitap.org copy.
 * 'icon' is a name from includes/icons.php.
 * 'pendingDetails' shows a note for information Kutitap still needs to supply
 * (formats, schedules, fees, eligibility).
 */
declare(strict_types=1);

function services(): array
{
    return [
        [
            'slug'    => 'content-creation',
            'number'  => '01',
            'title'   => 'Content Creation',
            'icon'    => 'video',
            'summary' => 'Expert guidance on content creation and live streaming, whether you game, perform or entertain.',
            'covers'  => ['Content creation guidance', 'Live streaming guidance', 'For gamers, performers and entertainers'],
            'cta'     => ['label' => 'Ask about content support', 'href' => 'contact.php?topic=creator'],
            'image'   => 'A creator at their streaming setup: ring light, camera and chat on screen',
            'pendingDetails' => true,
        ],
        [
            'slug'    => 'personal-branding',
            'number'  => '02',
            'title'   => 'Personal Branding',
            'icon'    => 'fingerprint',
            'summary' => 'Expert guidance on personal branding for live streamers and content creators, whether you game, perform or entertain.',
            'covers'  => ['Personal branding guidance', 'For live streamers and content creators', 'Building a presence that is recognisably you'],
            'cta'     => ['label' => 'Talk to us about your brand', 'href' => 'contact.php?topic=creator'],
            'image'   => 'Portrait of a creator, styled shoot for a profile or channel banner',
            'pendingDetails' => true,
        ],
        [
            'slug'    => 'creator-training',
            'number'  => '03',
            'title'   => 'Creator Training',
            'icon'    => 'graduation-cap',
            'summary' => 'The technical side of streaming, audience engagement, and preparation for media interviews and press conferences.',
            'covers'  => ['The technical side of streaming', 'Audience engagement', 'Media interview preparation', 'Press conference preparation'],
            'cta'     => ['label' => 'Ask about training', 'href' => 'contact.php?topic=creator'],
            'image'   => 'A training session: trainer and creators around a streaming rig',
            'pendingDetails' => true,
        ],
        [
            'slug'    => 'talent-management',
            'number'  => '04',
            'title'   => 'Talent Management',
            'icon'    => 'briefcase',
            'summary' => 'We help turn your passion into a career: guidance, new opportunities, and a team in your corner at every step.',
            'covers'  => ['Career guidance', 'New opportunities', 'A team in your corner at every step'],
            'cta'     => ['label' => 'Apply to be our next creator', 'href' => 'contact.php?topic=creator'],
            'image'   => 'Creator and manager reviewing an opportunity together',
            'pendingDetails' => true,
        ],
        [
            'slug'    => 'events',
            'number'  => '05',
            'title'   => 'Events',
            'icon'    => 'party-popper',
            'summary' => 'Activities to learn, network and unwind together. Think networking meets tambay: relaxed and friendly.',
            'covers'  => ['Activities to learn together', 'Networking', 'Relaxed, friendly tambay time'],
            'cta'     => ['label' => 'See events & updates', 'href' => 'updates.php'],
            'relatedProgramme' => 'weekend-palooza-initiative',
            'image'   => 'Creators gathered at a relaxed community meet-up',
            'pendingDetails' => true,
        ],
        [
            'slug'    => 'accommodation',
            'number'  => '06',
            'title'   => 'Accommodation',
            'icon'    => 'bed-double',
            'summary' => 'A safe, comfortable place to stay while you train or study, so you can focus on growing.',
            'covers'  => ['A safe, comfortable place to stay', 'While you train or study', 'Room to focus on growing'],
            'cta'     => ['label' => 'Enquire about accommodation', 'href' => 'contact.php?topic=accommodation'],
            'image'   => 'A calm, comfortable shared living space',
            'pendingDetails' => true,
        ],
    ];
}
