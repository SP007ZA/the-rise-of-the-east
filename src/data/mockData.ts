/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Event, GalleryAlbum, Product, JournalPost, MembershipPlan, SystemSettings, } from "../app/types";


export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    email: 'jonhmillerthethird@gmail.com',
    name: 'John Miller III',
    role: 'admin',
    membershipType: 'annual',
    membershipExpiry: '2027-07-01',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200',
    createdAt: '2026-01-15'
  },
  {
    id: 'user-2',
    email: 'sophia.v@THE RISE OF THE EAST.luxury',
    name: 'Sophia Valerius',
    role: 'member',
    membershipType: 'monthly',
    membershipExpiry: '2026-08-01',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200',
    createdAt: '2026-03-10'
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-monthly',
    name: 'THE RISE OF THE EAST ESSENTIAL (MONTHLY)',
    price: 45,
    interval: 'month',
    features: [
      'Priority access to Event Ticketing',
      'Access to Member-Only Gallery previews',
      '10% exclusive discount on all THE RISE OF THE EAST merchandise',
      'Invitations to standard members gatherings',
      'Curated digital journal and playlist logs'
    ]
  },
  {
    id: 'plan-annual',
    name: 'THE RISE OF THE EAST PRIVÉ (ANNUAL)',
    price: 450,
    interval: 'year',
    features: [
      'Everything in THE RISE OF THE EAST Essential',
      'Complimentary access to 2 events per year',
      'VIP backstage invitations & priority queue',
      'Exclusive limited-edition THE RISE OF THE EAST Atelier drops',
      'Dedicated concierge support and custom profile options',
      'Two guest passes per major showcase event'
    ]
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'THE RISE OF THE EAST ATELIER M01 OVERSIZED TEE',
    slug: 'THE RISE OF THE EAST-atelier-m01-tee',
    description: 'Heavyweight organic cotton. Boxy silhouette. Features high-density contrast signature branding on spine and collar.',
    detailedDescription: 'Constructed from 320GSM ultra-premium organic cotton, the M01 Oversized Tee represents the pinnacle of luxury streetwear. Finished with raw flatlock stitching details, a ribbed crew neck, and subtle tone-on-tone embroidery. Engineered in Japan, tailored for an elegant silhouette.',
    price: 110,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800'
    ],
    variants: [
      { id: 'v-1-s', name: 'S / Onyx', priceOffset: 0, stock: 15 },
      { id: 'v-1-m', name: 'M / Onyx', priceOffset: 0, stock: 24 },
      { id: 'v-1-l', name: 'L / Onyx', priceOffset: 0, stock: 12 },
      { id: 'v-1-xl', name: 'XL / Onyx', priceOffset: 0, stock: 5 }
    ],
    collections: ['new-releases', 'best-sellers'],
    featured: true,
    stock: 56
  },
  {
    id: 'prod-2',
    name: 'THE RISE OF THE EAST ATELIER SCENIC HOODIE',
    slug: 'THE RISE OF THE EAST-atelier-scenic-hoodie',
    description: 'Double-faced French Terry. Custom laser-engraved eyelets and heavy premium drawstrings.',
    detailedDescription: 'Crafted from 480GSM luxury double-faced cotton French Terry, this structural piece features drop shoulders, a seamless front pocket pouch, and high-resolution screenprint detailing of THE RISE OF THE EAST Chapter I: Nocturnal Symphony on the reverse back panel.',
    price: 185,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800'
    ],
    variants: [
      { id: 'v-2-s', name: 'S / Alabaster', priceOffset: 0, stock: 8 },
      { id: 'v-2-m', name: 'M / Alabaster', priceOffset: 0, stock: 14 },
      { id: 'v-2-l', name: 'L / Alabaster', priceOffset: 0, stock: 10 }
    ],
    collections: ['new-releases', 'event-merchandise'],
    featured: true,
    stock: 32
  },
  {
    id: 'prod-3',
    name: 'THE RISE OF THE EAST CHRONICLES VOL I - NOCTURNAL ESSAYS',
    slug: 'THE RISE OF THE EAST-chronicles-vol-1',
    description: 'Limited edition high-density printed photobook and architectural retrospective. Heavy textured sleeve.',
    detailedDescription: 'A 240-page clothbound hardback editorial journey tracking the architectural and sound philosophy of THE RISE OF THE EAST\'s nocturnal showcases. Printed on high-grade archival Fedrigoni paper, hand-numbered. Limited to 500 copies worldwide.',
    price: 85,
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800',
      'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800'
    ],
    variants: [
      { id: 'v-3-std', name: 'Standard Hardback', priceOffset: 0, stock: 100 }
    ],
    collections: ['best-sellers'],
    featured: false,
    stock: 100
  },
  {
    id: 'prod-4',
    name: 'THE RISE OF THE EAST SIGNATURE PARFUM: SOLITUDE (50ML)',
    slug: 'THE RISE OF THE EAST-signature-parfum-solitude',
    description: 'Crafted with premium notes of smoke, cedarwood, dry amber, and deep black tea extracts.',
    detailedDescription: 'A sensory experience in an elegant matte black monolith bottle. Solitude evokes the feeling of raw concrete surfaces, midnight velvet chambers, and crackling pine logs. Hand-blended in Grasse, France.',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800'
    ],
    variants: [
      { id: 'v-4-50ml', name: '50ml Extract', priceOffset: 0, stock: 30 }
    ],
    collections: ['new-releases', 'best-sellers'],
    featured: true,
    stock: 30
  }
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'event-1',
    title: 'CHAPTER IV: NOCTURNAL BRUTALISM',
    slug: 'chapter-iv-nocturnal-brutalism',
    description: 'An immersive concrete-hall sensory event merging deep melodic techno, raw structural visual mappings, and physical light installations.',
    detailedDescription: 'Enter the raw concrete arches of the Silo Chambers. Chapter IV brings together visual architectural structures, high-fidelity sub-sonics, and limited-access spatial interactions. Guided by international sound curators and responsive projection technology, this is an invitation to witness sound as a tactile force.',
    date: '2026-08-14',
    time: '22:00 - 05:00',
    venue: 'THE SILO CHAMBERS, DOCKLANDS',
    dressCode: 'STRICTLY ALL BLACK / MONOCHROMATIC / HIGH-STREET AVANT-GARDE',
    mapsUrl: 'https://maps.google.com/?q=The+Silo+Chambers+Docklands+London',
    mapsCoordinates: { lat: 51.5033, lng: 0.0244 },
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200',
    bannerImage: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1600',
    artists: [
      {
        id: 'art-1',
        name: 'KORI [BERLIN]',
        role: 'Sound Architect / Melodic Live',
        bio: 'Berlin-based visual and sound curator famed for dark-ambient soundscapes and modular synthesis setups.',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400',
        instagram: '@kori_music'
      },
      {
        id: 'art-2',
        name: 'ANIMA COLLECTIVE',
        role: 'Spatial Visual Mapping Developers',
        bio: 'Avant-garde creative studio specialing in responsive laser geometry and concrete illumination.',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400',
        instagram: '@anima.co'
      }
    ],
    schedules: [
      { id: 'sch-1', time: '22:00', activity: 'Doors Open & Ambient Soundscape Integration' },
      { id: 'sch-2', time: '23:30', activity: 'Anima Collective: Architectural Mapping Initiation' },
      { id: 'sch-3', time: '01:00', activity: 'Kori: Live Modular Performance (Chapter IV)' },
      { id: 'sch-4', time: '03:30', activity: 'After-hours Deep Resonance Synthesis' }
    ],
    ticketTypes: [
      { id: 't-1-gen', name: 'GENERAL RELEASE', price: 65, description: 'General entry access to Silo Chambers, architectural mapping, and standard main floor access.', available: 120, maxCapacity: 150 },
      { id: 't-1-vip', name: 'THE RISE OF THE EAST PRIVÉ VIP', price: 150, description: 'Exclusive access to Upper-Mezzanine overlook, priority express queue, 1 complimentary THE RISE OF THE EAST Atelier merchandise token, and backstage lounge access.', available: 22, maxCapacity: 30 },
      { id: 't-1-mem', name: 'THE RISE OF THE EAST MEMBER RESERVED', price: 50, description: 'Discounted priority access rate exclusively available for active THE RISE OF THE EAST Essential & Privé members. ID required at entry.', available: 45, maxCapacity: 50 }
    ],
    faqs: [
      { question: 'Is there a strict dress code constraint?', answer: 'Yes. To maintain the cinematic visual harmony of the showcase, all attendees must wear strictly monochromatic black or deep charcoal clothing. Avant-garde street styles are highly recommended.' },
      { question: 'Are cameras or recording devices permitted?', answer: 'No professional camera gear or tripods are allowed without prior press pass approvals. Cell phone lenses will be sealed with sleek THE RISE OF THE EAST branded stickers upon entrance to encourage absolute presence.' },
      { question: 'How is ticketing validation handled?', answer: 'All tickets generate a custom encrypted high-definition QR ticket on your Member Account dashboard, which can be scanned directly from your mobile device.' }
    ],
    featured: true,
    status: 'upcoming'
  },
  {
    id: 'event-2',
    title: 'CHAPTER III: KINETIC ECHOES',
    slug: 'chapter-iii-kinetic-echoes',
    description: 'An exploration of physical body movement, light speed dynamics, and rhythmic precision in a subterranean cavern environment.',
    detailedDescription: 'Set 30 meters beneath the earth, Chapter III integrated deep techno acoustics with strobe mirrors to create an optical and sonic illusion of suspended time.',
    date: '2026-05-20',
    time: '23:00 - 06:00',
    venue: 'THE SUBTERRANEAN RESERVOIR',
    dressCode: 'STRICTLY ALL BLACK / INDUSTRIAL CHIC',
    mapsUrl: 'https://maps.google.com/?q=Subterranean+Reservoir+London',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200',
    bannerImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1600',
    artists: [
      { id: 'art-3', name: 'VNDR [PARIS]', role: 'Sub-Bass Architect', bio: 'Industrial techno pioneer with releases on leading dark-ambient labels.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400' }
    ],
    schedules: [],
    ticketTypes: [],
    faqs: [],
    featured: false,
    status: 'past'
  }
];

export const INITIAL_GALLERY: GalleryAlbum[] = [
  {
    id: 'gal-1',
    title: 'CHAPTER III: KINETIC MIRAGES',
    slug: 'chapter-iii-kinetic-mirages',
    description: 'An editorial capture of suspended animation, mirror geometries, and human expressions during our underground reservoir showcase.',
    date: '2026-05-22',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800',
    media: [
      { id: 'm-1-1', type: 'image', url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200', caption: 'Laser refraction off hand-cut raw slate stone pillars.' },
      { id: 'm-1-2', type: 'image', url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1200', caption: 'The physical presence of raw sonic bass lines.' },
      { id: 'm-1-3', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200', caption: 'Subterranean corridors during deep ambient transition.' },
      { id: 'm-1-4', type: 'image', url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200', caption: 'Abstract lighting installation representing flow and decay.' }
    ]
  },
  {
    id: 'gal-2',
    title: 'THE RISE OF THE EAST ATELIER CHAPTER I: NOCTURNAL SHADOWS',
    slug: 'THE RISE OF THE EAST-atelier-nocturnal-shadows',
    description: 'Minimalist editorial campaign shot in raw brutalist architectural structures.',
    date: '2026-03-05',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800',
    media: [
      { id: 'm-2-1', type: 'image', url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200', caption: 'The M01 Oversized Tee in deep Onyx finish.' },
      { id: 'm-2-2', type: 'image', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200', caption: 'Scenic French Terry structured fit close-ups.' },
      { id: 'm-2-3', type: 'image', url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200', caption: 'Geometric tailoring details shot against concrete facades.' }
    ]
  }
];

export const INITIAL_JOURNAL: JournalPost[] = [
  {
    id: 'post-1',
    title: 'ARCHITECTURAL RHYTHM: SOUND WITHIN BRUTALISM',
    slug: 'architectural-rhythm-sound-within-brutalism',
    excerpt: 'An investigation into how raw concrete walls, high ceilings, and hard geometric surfaces function as acoustic resonators and physical amplifiers.',
    content: `Brutalist architecture, defined by its monolithic raw concrete forms and expressive structural frames, was never designed to be silent. It was designed to represent truth in materials.

When we introduce high-fidelity electronic acoustics into these spaces, we trigger a profound physical dialogue. The porous yet solid concrete serves as a unique acoustic reflector, absorbing harsh high frequencies while allowing deep low-end sub-frequencies to resonate with terrifying, tactile clarity.

In Chapter IV: Nocturnal Brutalism, our sound design embraces these spatial characteristics. We do not try to damp the room; we treat the concrete as a musical instrument in its own right, designing rhythmic structures that bounce, compound, and expand within the Silo Chambers.

We invite you to experience this dialogue firsthand. It is not just about hearing sound, but feeling the raw material of the building vibrate in perfect unison with the sound waves.`,
    date: '2026-06-25',
    author: 'SIMPHIWE',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
    tags: ['Architecture', 'Acoustics', 'Brutalism', 'Philosophy']
  },
  {
    id: 'post-2',
    title: 'ATELIER ESSAYS: THE WEIGHT OF COTTON',
    slug: 'atelier-essays-the-weight-of-cotton',
    excerpt: 'Why the hand-feel, structural density, and drape of heavy-weight cotton fabrics represent a return to physical craftsmanship in luxury streetwear.',
    content: `In an era of rapid digital replication and light, synthetic, disposable garments, we find beauty in physical weight. 

Weight represents consequence. It represents the actual density of plant fibers bound tightly together under immense tension. When you wear a garment crafted from 480GSM French Terry or 320GSM organic cotton, the feeling is immediately grounding.

The garment holds its own form, independent of the body underneath. It creates structure, throwing elegant, dramatic shadows that shift as you move. It is an editorial statement of permanence.

Our THE RISE OF THE EAST Atelier collections are obsessed with this weight. We spend months sourcing custom weave cotton from specialized mills in Okayama, ensuring the exact dry texture and raw, natural drape that defines the modern luxury silhouette.`,
    date: '2026-04-12',
    author: 'TREVOR',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200',
    tags: ['Atelier', 'Craftsmanship', 'Design', 'Textiles']
  }
];

export const SYSTEM_SETTINGS: SystemSettings = {
  siteName: 'THE RISE OF THE EAST',
  siteDescription: 'Premium lifestyle, event, and editorial brand.',
  contactEmail: 'concierge@THE RISE OF THE EAST.luxury',
  currency: 'ZAR',
  enableTicketSales: true,
  maintenanceMode: false
};
