export interface MaterialItem {
  label: string;
  value: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
  counter: string;
  isFullWidth: boolean;
  isCad?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  indexTitle: string;
  location: string;
  typology: string;
  category: 'Residences';
  floorArea: string;
  completed: string;
  tagline: string;
  conceptTitle: string;
  conceptBody: string;
  heroTopCaption: string;
  heroBottomCaption: string;
  heroCounter: string;
  heroImage: string;
  cardImage: string;
  heroIsCad?: boolean;
  photoCountLabel: string;
  materials: MaterialItem[];
  gallery: GalleryItem[];
}

export interface ShowcaseSlide {
  src: string;
  alt: string;
  slug: string;
  title: string;
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  { src: '/images/tiara-hero.jpg', alt: 'Tiara House — Facade View', slug: 'tiara-house', title: 'Tiara House' },
  { src: '/images/fanessa-hero.jpg', alt: 'Fanessa House — Facade View', slug: 'fanessa-house', title: 'Fanessa House' },
  { src: '/images/gerry-hero.jpg', alt: 'Gerry House — Facade View', slug: 'gerry-house', title: 'Gerry House' },
  { src: '/images/dry-garden-front.jpg', alt: 'Dry Garden RT House — Front View', slug: 'dry-garden', title: 'Dry Garden' },
  { src: '/images/neta-view2.jpg', alt: 'Neta House — Interior View', slug: 'neta-house', title: 'Neta House' },
  { src: '/images/virly-view2.jpg', alt: 'Virly House — Wardrobe View', slug: 'virly-house', title: 'Virly House' },
  { src: '/images/virly-view5.jpg', alt: 'Virly House — Dressing Area', slug: 'virly-house', title: 'Virly House' },
  { src: '/images/virly-hero.jpg', alt: 'Virly House — Master Room', slug: 'virly-house', title: 'Virly House' },
];

// Ordered identically to the Figma Project Index frame grid:
// Row 1: Tiara House, Fanessa House, Gerry House
// Row 2: Dry Garden, Neta House, Virly House
export const PROJECTS: Project[] = [
  {
    slug: 'tiara-house',
    title: 'Tiara House',
    indexTitle: 'Tiara House',
    location: 'Cilandak, South Jakarta',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '803m²',
    completed: '2025',
    tagline:
      'Its boundaries are formed not to confine, but to filter the noise outside through crisp planes and warm light. Each level shapes a moment of pause—from daily life and calm water to stillness beneath the open sky.',
    conceptTitle: 'Vertical Courtyard',
    conceptBody:
      'Measured in both mass and void, this four-story residence treats shelter as a balance between enclosure and openness. Crisp white planes, dark perforated screens, and warm timber soften the boundary with the city—filtering its noise while turning harsh daylight into quiet shadow. At the center, an inner courtyard, dry garden, and open void let air, water, and light move freely through daily life. Moving upward from grounded routines to shared rooms, private rest, and an open rooftop, each level offers a quiet pause beneath the sky.',
    heroTopCaption: 'Facade View',
    heroBottomCaption: 'Facade View',
    heroCounter: '01 / 05',
    heroImage: '/images/tiara-hero.jpg',
    cardImage: '/images/tiara-hero.jpg',
    photoCountLabel: '5 Photographs',
    materials: [
      { label: 'Primary Mass', value: 'White Plaster Finish' },
      { label: 'Walls', value: 'Dark Textured Concrete' },
      { label: 'Timber & Slats', value: 'Timber / WPC Slats' },
      { label: 'Secondary Skin', value: 'Perforated Screen' },
      { label: 'Glazing & Metal', value: 'Dark Metal & Glass' },
    ],
    gallery: [
      {
        src: '/images/tiara-floorplan.jpg',
        caption: 'Floor Plan',
        counter: '02 / 05',
        isFullWidth: true,
        isCad: true,
      },
      {
        src: '/images/tiara-section.jpg',
        caption: 'Section',
        counter: '03 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/tiara-side.jpg',
        caption: 'Side View',
        counter: '04 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/tiara-inside.jpg',
        caption: 'View inside',
        counter: '05 / 05',
        isFullWidth: true,
        isCad: true,
      },
    ],
  },
  {
    slug: 'fanessa-house',
    title: 'Fanessa House',
    indexTitle: 'Fanessa House',
    location: 'West Jakarta',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '244.8m²',
    completed: '2026',
    tagline:
      'Shaped by angled stone-textured frames and deep matte-black recesses, this three-story urban house treats a compact lot through vertical depth and sharp restraint. Slim bands of linear light trace its folded edges, turning dark surfaces into quiet relief.',
    conceptTitle: 'Monolith & Light',
    conceptBody:
      'Seen from the street, the elevation rises as an interlocking composition of rough, charcoal stone-textured planes and projected matte-black boxes. Overhead, a sharply canted hood angles across the upper floor, balancing a cantilevered dark frame and recessed glass balcony below, while crisp linear LED strips slice diagonally through the heavy geometry. At the middle level, deep shadows shelter angled light accents alongside greenery climbing from within the structure. Grounded by a matte-black expanded-metal gate, vertical slats, and concrete planter boxes softened by tropical foliage, the facade balances bold sculptural weight with controlled privacy.',
    heroTopCaption: 'Facade View',
    heroBottomCaption: 'Facade View',
    heroCounter: '01 / 05',
    heroImage: '/images/fanessa-hero.jpg',
    cardImage: '/images/fanessa-hero.jpg',
    photoCountLabel: '5 Photographs',
    materials: [
      { label: 'Primary Mass', value: 'Textured Stone Coating (Addstone)' },
      { label: 'Secondary Frames', value: 'Matte Black ACP & Panel' },
      { label: 'Glazing & Railing', value: 'Tempered Glass (10mm)' },
      { label: 'Gate & Screen', value: 'Black Expanded Metal' },
      { label: 'Lighting Accent', value: 'Recessed Linear LED' },
    ],
    gallery: [
      {
        src: '/images/fanessa-floorplan.jpg',
        caption: 'Floor Plan',
        counter: '02 / 05',
        isFullWidth: true,
        isCad: true,
      },
      {
        src: '/images/fanessa-section.jpg',
        caption: 'Section',
        counter: '03 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/fanessa-side.jpg',
        caption: 'Side View',
        counter: '04 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/fanessa-inside.jpg',
        caption: 'View inside',
        counter: '05 / 05',
        isFullWidth: true,
        isCad: true,
      },
    ],
  },
  {
    slug: 'gerry-house',
    title: 'Gerry House',
    indexTitle: 'Gerry House',
    location: 'Balikpapan, East Kalimantan',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '554,4m²',
    completed: '2026',
    tagline:
      'Defined by leaning concrete portals and weathered rust-toned cladding, this residence frames daily life between raw weight and quiet shadow. Deep recesses soften the tropical sun, opening selectively toward surrounding gardens and sky.',
    conceptTitle: 'Sculpted Elevation',
    conceptBody:
      'From the street, the elevation pairs two stepped, leaning concrete portals set above a low perimeter wall. Deeply recessed weathered panels and slim corner glazing sit within each frame, softening direct sunlight while maintaining privacy from the road. Below, a diagonal concrete band cuts across the base beside a matte-black gate and recessed entry portal, guiding arrival with quiet clarity. Warm linear lighting grazes the horizontal and angled joints, bringing subtle depth and balance to the raw surfaces.',
    heroTopCaption: 'Facade View',
    heroBottomCaption: 'Facade View',
    heroCounter: '01 / 05',
    heroImage: '/images/gerry-hero.jpg',
    cardImage: '/images/gerry-hero.jpg',
    photoCountLabel: '5 Photographs',
    materials: [
      { label: 'Primary Mass', value: 'Exposed Concrete Finish' },
      { label: 'Facade Cladding', value: 'Weathered Metal / Corten Finish' },
      { label: 'Gate & Framing', value: 'Matte Black Steel' },
      { label: 'Recessed Accents', value: 'Timber Slats & Linear LED' },
      { label: 'Glazing', value: 'Dark Tinted Glass' },
    ],
    gallery: [
      {
        src: '/images/gerry-floorplan.jpg',
        caption: 'Floor Plan',
        counter: '02 / 05',
        isFullWidth: true,
        isCad: true,
      },
      {
        src: '/images/gerry-section.jpg',
        caption: 'Section',
        counter: '03 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/gerry-side.jpg',
        caption: 'Side View',
        counter: '04 / 05',
        isFullWidth: false,
        isCad: true,
      },
      {
        src: '/images/gerry-inside.jpg',
        caption: 'View inside',
        counter: '05 / 05',
        isFullWidth: true,
        isCad: true,
      },
    ],
  },
  {
    slug: 'dry-garden',
    title: 'Dry Garden RT House',
    indexTitle: 'Dry Garden',
    location: 'Jatiwarna, Bekasi',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '64.2 m²',
    completed: '2026',
    tagline:
      'Modern minimalist Dry Garden concept presents a functional lounge area on a wooden deck, complete with a harmonious neutral-toned outdoor furniture set.',
    conceptTitle: 'Landscape Composition',
    conceptBody:
      'The modern minimalist Dry Garden concept is designed as a functional outdoor sanctuary that unites a comfortable lounging area with strong, characterful landscape aesthetics. Taking advantage of the open sky alongside partial shelter from a black-framed glass canopy, the design creates a relaxing space that feels airy, clean, and low-maintenance while serving as a primary visual accent for the surrounding interior spaces.',
    heroTopCaption: 'Backyard area',
    heroBottomCaption: 'Side View',
    heroCounter: '01 / 06',
    heroImage: '/images/dry-garden-hero.jpg',
    cardImage: '/images/dry-garden-front.jpg',
    photoCountLabel: '6 Photographs',
    materials: [
      { label: 'Flooring', value: 'Pebble Floor, Decking' },
      { label: 'Walls', value: 'Andesit stones' },
      { label: 'Sand & Stones', value: 'Raked sand and Kinds of Stones' },
      { label: 'Plants', value: 'Japanese Bamboo, Bonsai, Tabebuya Tree' },
      { label: 'Furniture', value: 'Woven Rope' },
    ],
    gallery: [
      {
        src: '/images/dry-garden-front.jpg',
        caption: 'Front View',
        counter: '02 / 06',
        isFullWidth: false,
      },
      {
        src: '/images/dry-garden-side.jpg',
        caption: 'Side View',
        counter: '03 / 06',
        isFullWidth: false,
      },
      {
        src: '/images/dry-garden-inside.jpg',
        caption: 'View inside',
        counter: '04 / 06',
        isFullWidth: true,
      },
      {
        src: '/images/dry-garden-front-night.jpg',
        caption: 'Front View Night',
        counter: '05 / 06',
        isFullWidth: false,
      },
      {
        src: '/images/dry-garden-side-night.jpg',
        caption: 'Side View Night',
        counter: '06 / 06',
        isFullWidth: false,
      },
    ],
  },
  {
    slug: 'neta-house',
    title: 'Neta House',
    indexTitle: 'Neta House',
    location: 'Senayan, South Jakarta',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '19m²',
    completed: '2025',
    tagline:
      'Organized around a single sweeping curve, this compact mezzanine bedroom pairs a raised sleeping loft with a sheltered dressing alcove below. Soft blush planes, arched millwork, and warm wood treads balance playful character with calm, practical order.',
    conceptTitle: 'Kids Mezzanine Bedroom',
    conceptBody:
      'Seen from the entrance, a circular cut-out frames the lower wardrobe alcove, turning the underside of the sleeping loft into a quiet dressing zone lined with arched mirror doors, built-in open shelving, and a patterned round rug. Soft indirect LED strips trace the recessed shelves, curved platform edge, and each stair tread, guiding movement up the winding staircase alongside a slim polished-steel handrail. Above, the raised platform holds a compact bed backed by scalloped blush panels and a muted hot-air balloon mural, set against a dark door frame and full-height glazed opening that brings natural daylight into the room.',
    heroTopCaption: 'View 1',
    heroBottomCaption: 'View 1',
    heroCounter: '01 / 04',
    heroImage: '/images/neta-hero.jpg',
    cardImage: '/images/neta-view3.jpg',
    photoCountLabel: '4 Photographs',
    materials: [
      { label: 'Primary Millwork', value: 'Matte Blush Pink & Cream Finish' },
      { label: 'Flooring & Treads', value: 'Light Wood Plank Finish' },
      { label: 'Mirror & Hardware', value: 'Arched Mirror & Brass Pulls' },
      { label: 'Railing', value: 'Polished Stainless Steel' },
      { label: 'Lighting Accent', value: 'Recessed Linear LED' },
    ],
    gallery: [
      {
        src: '/images/neta-view2.jpg',
        caption: 'View 2',
        counter: '02 / 04',
        isFullWidth: true,
      },
      {
        src: '/images/neta-view3.jpg',
        caption: 'View 3',
        counter: '03 / 04',
        isFullWidth: true,
      },
      {
        src: '/images/neta-view4.jpg',
        caption: 'View 4',
        counter: '04 / 04',
        isFullWidth: true,
      },
    ],
  },
  {
    slug: 'virly-house',
    title: 'Virly House',
    indexTitle: 'Virly House',
    location: 'Sentul, Bogor',
    typology: 'Private Residence',
    category: 'Residences',
    floorArea: '56,4m²',
    completed: '2025',
    tagline:
      'Taupe paneling, warm wood flooring, and smoked-glass wardrobes shape a compact bedroom built around quiet contrast. Concealed light along the mirror and shelving keeps the room calm from morning through evening.',
    conceptTitle: 'Quiet Contrast',
    conceptBody:
      'One continuous wall ties sleeping, dressing, and storage into a single composed plane. Matte taupe panels with crisp vertical grooves frame the upholstered bed, transitioning smoothly into fluted slats behind a rounded backlit mirror and compact floating vanity. Adjacent, a full-height wardrobe pairs matte white doors with black-framed tinted glass lit gently from within, while a side mirror and slender pendant lamps extend the sense of depth across the room. Facing the bed, dark drapery and sheer curtains filter daylight behind a low white-and-timber console, anchoring daily rest without visual clutter.',
    heroTopCaption: 'View 1',
    heroBottomCaption: 'View 1',
    heroCounter: '01 / 05',
    heroImage: '/images/virly-hero.jpg',
    cardImage: '/images/virly-view2.jpg',
    photoCountLabel: '5 Photographs',
    materials: [
      { label: 'Primary Mass', value: 'Exposed Concrete Finish' },
      { label: 'Facade Cladding', value: 'Weathered Metal / Corten Finish' },
      { label: 'Gate & Framing', value: 'Matte Black Steel' },
      { label: 'Recessed Accents', value: 'Timber Slats & Linear LED' },
      { label: 'Glazing', value: 'Dark Tinted Glass' },
    ],
    gallery: [
      {
        src: '/images/virly-view2.jpg',
        caption: 'View 2',
        counter: '02 / 05',
        isFullWidth: true,
      },
      {
        src: '/images/virly-view3.jpg',
        caption: 'View 3',
        counter: '03 / 05',
        isFullWidth: false,
      },
      {
        src: '/images/virly-view4.jpg',
        caption: 'View 4',
        counter: '04 / 05',
        isFullWidth: false,
      },
      {
        src: '/images/virly-view5.jpg',
        caption: 'View 5',
        counter: '05 / 05',
        isFullWidth: true,
      },
    ],
  },
];

export const SITE_INFO = {
  name: 'Kurnia Sandi',
  role: 'ARCHITECTURAL DRAFTER & INTERIOR DESIGN',
  bio: 'Interior Designer & Architectural Drafter experienced in translating design concepts and 3D models into precise 2D working drawings (DED, shop drawings, and as-built drawings). Proficient in AutoCAD, SketchUp, and SketchUp LayOut for accurate technical documentation, while actively exploring UI/UX Design to expand my creative approach into digital interfaces.',
  discipline: 'Architectural & Interior Design',
  focus: 'Private Residences, Commercial Spaces & Landscape',
  backgroundPrefix: 'Best Graduate',
  backgroundParts: [
    { bold: true, text: 'Best Graduate' },
    { bold: false, text: ' in ' },
    { bold: true, text: 'Building Modeling and Information Design (DPIB)' },
    { bold: false, text: ' from ' },
    { bold: true, text: 'SMKN 1 Gunungguruh' },
    { bold: false, text: ' (2024), with a strong foundation in technical drafting, 3D modeling, and rendering using ' },
    { bold: true, text: 'AutoCAD' },
    { bold: false, text: ', ' },
    { bold: true, text: 'SketchUp' },
    { bold: false, text: ', and ' },
    { bold: true, text: 'Enscape' },
    { bold: false, text: '.' },
  ],
  closingLine:
    'Residential and commercial design, carried from early layout to clear technical drawings.',
  email: 'inboxkurniasandi@gmail.com',
  whatsappDisplay: '+62 838 9833 2549',
  whatsappHref: 'https://wa.me/6283898332549',
  emailHref: 'mailto:inboxkurniasandi@gmail.com',
  portrait: '/images/portrait.jpg',
};
