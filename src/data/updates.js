/**
 * Events and updates.
 *
 * No dated events are published on the current website, so `events` is empty
 * and the site shows a designed "Abangan!" empty state. Add events like:
 *
 *   {
 *     id: 'palooza-2027-01',
 *     title: 'Weekend Palooza',
 *     date: '2027-01-18',            // ISO date (YYYY-MM-DD)
 *     time: '2:00 PM',               // optional
 *     location: 'Venue name, City',  // optional
 *     programme: 'weekend-palooza-initiative', // optional programme slug
 *     description: 'Short description.',
 *     link: { label: 'Register', href: 'https://…' }, // optional
 *   }
 *
 * Long term this should come from a CMS (see README → Backend integration).
 */
export const events = []

/**
 * Announcements and programme news. All drawn from existing site content;
 * items have no dates because none are published. Add `date` (ISO) when known.
 */
export const updates = [
  {
    id: 'new-website',
    category: 'Announcement',
    title: 'A new home for Kutitap Collective',
    body: 'Our full website is here. Sign up to hear first about workshops, events and news.',
    link: { label: 'Get updates', to: '/#newsletter' },
  },
  {
    id: 'creator-applications',
    category: 'Applications',
    title: 'Want to be our next creator?',
    body: 'Get updates on applications. Who knows, you might be the next big thing.',
    link: { label: 'Get application updates', to: '/#newsletter' },
  },
  {
    id: 'izar-internships',
    category: 'Programme news',
    title: 'Internships and training with Izar Connect',
    body: 'Internships and training, run with Izar Connect through the Izar Connect Institute.',
    link: { label: 'About the programme', to: '/programmes/izar-connect-institute' },
  },
  {
    id: 'weekend-palooza',
    category: 'Community',
    title: 'Weekend Palooza Initiative',
    body: 'Events where creators learn, network and relax together. Think networking meets tambay.',
    link: { label: 'About the programme', to: '/programmes/weekend-palooza-initiative' },
  },
]

export const updateCategories = ['All', 'Announcement', 'Applications', 'Programme news', 'Community']
