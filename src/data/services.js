import { BedDouble, Briefcase, Fingerprint, GraduationCap, PartyPopper, Video } from 'lucide-react'

/**
 * Services.
 * Descriptions and "covers" points are drawn from the existing kutitap.org copy.
 * On the current site "Content and personal branding" is one service and
 * "Events and community" another; here they are presented as the six services
 * requested in the brief, re-using the original wording.
 *
 * `pendingDetails` marks information the client still needs to supply
 * (formats, schedules, fees, eligibility). It is shown as a labelled note.
 */
export const services = [
  {
    slug: 'content-creation',
    number: '01',
    title: 'Content Creation',
    icon: Video,
    summary:
      'Expert guidance on content creation and live streaming, whether you game, perform or entertain.',
    covers: ['Content creation guidance', 'Live streaming guidance', 'For gamers, performers and entertainers'],
    cta: { label: 'Ask about content support', to: '/contact?topic=creator' },
    image: 'A creator at their streaming setup: ring light, camera and chat on screen',
    pendingDetails: true,
  },
  {
    slug: 'personal-branding',
    number: '02',
    title: 'Personal Branding',
    icon: Fingerprint,
    summary:
      'Expert guidance on personal branding for live streamers and content creators, whether you game, perform or entertain.',
    covers: ['Personal branding guidance', 'For live streamers and content creators', 'Building a presence that is recognisably you'],
    cta: { label: 'Talk to us about your brand', to: '/contact?topic=creator' },
    image: 'Portrait of a creator, styled shoot for a profile or channel banner',
    pendingDetails: true,
  },
  {
    slug: 'creator-training',
    number: '03',
    title: 'Creator Training',
    icon: GraduationCap,
    summary:
      'The technical side of streaming, audience engagement, and preparation for media interviews and press conferences.',
    covers: [
      'The technical side of streaming',
      'Audience engagement',
      'Media interview preparation',
      'Press conference preparation',
    ],
    cta: { label: 'Ask about training', to: '/contact?topic=creator' },
    image: 'A training session: trainer and creators around a streaming rig',
    pendingDetails: true,
  },
  {
    slug: 'talent-management',
    number: '04',
    title: 'Talent Management',
    icon: Briefcase,
    summary:
      'We help turn your passion into a career: guidance, new opportunities, and a team in your corner at every step.',
    covers: ['Career guidance', 'New opportunities', 'A team in your corner at every step'],
    cta: { label: 'Apply to be our next creator', to: '/contact?topic=creator' },
    image: 'Creator and manager reviewing an opportunity together',
    pendingDetails: true,
  },
  {
    slug: 'events',
    number: '05',
    title: 'Events',
    icon: PartyPopper,
    summary:
      'Activities to learn, network and unwind together. Think networking meets tambay: relaxed and friendly.',
    covers: ['Activities to learn together', 'Networking', 'Relaxed, friendly tambay time'],
    cta: { label: 'See events & updates', to: '/updates' },
    relatedProgramme: 'weekend-palooza-initiative',
    image: 'Creators gathered at a relaxed community meet-up',
    pendingDetails: true,
  },
  {
    slug: 'accommodation',
    number: '06',
    title: 'Accommodation',
    icon: BedDouble,
    summary:
      'A safe, comfortable place to stay while you train or study, so you can focus on growing.',
    covers: ['A safe, comfortable place to stay', 'While you train or study', 'Room to focus on growing'],
    cta: { label: 'Enquire about accommodation', to: '/contact?topic=accommodation' },
    image: 'A calm, comfortable shared living space',
    pendingDetails: true,
  },
]
