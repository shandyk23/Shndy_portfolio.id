type Fit = 'cover' | 'contain' | 'fill'
export type ImageSlot = { file: string; label: string; wide?: boolean; fit?: Fit; crop?: [string, string, string] }

type Project = {
  id: string
  node: string
  title: string
  location: string
  area: string
  year: string
  intro: [string, string]
  heading: string
  story: string
  materials: [string, string][]
  hero: ImageSlot
  heroLabel?: string
  gallery: ImageSlot[]
  index?: ImageSlot
}

const image = (file: string, label: string, wide = true, fit: Fit = 'cover', crop?: ImageSlot['crop']): ImageSlot =>
  ({ file: `${file}.png`, label, wide, fit, crop })

const drawings = (plan: string, section: string, side: string, inside: string) => [
  image(plan, 'Floor Plan', true, 'contain'), image(section, 'Section', false, 'contain'),
  image(side, 'Side View ', false, 'contain'), image(inside, 'View inside', true, 'contain'),
]

const concrete: Project['materials'] = [
  ['Primary Mass', 'Exposed Concrete Finish'], ['Facade Cladding', 'Weathered Metal / Corten Finish'],
  ['Gate &Framing', 'Matte Black Steel'], ['Recessed Accents', 'Timber Slats & Linear LED'], ['Glazing', 'Dark Tinted Glass'],
]

export const projects: Project[] = [
  {
    id: 'tiara-house', node: '2018:993', title: 'Tiara House', location: 'Cilandak, South Jakarta', area: '803m²', year: '2025',
    intro: ['Its boundaries are formed not to confine, but to filter the noise outside through crisp planes and warm light.', 'Each level shapes a moment of pause—from daily life and calm water to stillness beneath the open sky.'],
    heading: 'Vertical Courtyard',
    story: 'Measured in both mass and void, this four-story residence treats shelter as a balance between enclosure and openness. Crisp white planes, dark perforated screens, and warm timber soften the boundary with the city—filtering its noise while turning harsh daylight into quiet shadow. At the center, an inner courtyard, dry garden, and open void let air, water, and light move freely through daily life. Moving upward from grounded routines to shared rooms, private rest, and an open rooftop, each level offers a quiet pause beneath the sky.',
    materials: [['Primary Mass', 'White Plaster Finish'], ['Walls', 'Dark Textured Concrete'], ['Timber & Slats', 'Timber / WPC Slats'], ['Secondary Skin', 'Perforated Screen'], ['Glazing & Metal', 'Dark Metal & Glass']],
    hero: image('ce128f6775c9929f', 'Facade View', true, 'contain'),
    gallery: drawings('e3295fa230519eb5', '06c6b8f158971435', 'ef0869907a6b536e', '69800bd13cf36fff'),
  },
  {
    id: 'fanessa-house', node: '2083:3', title: 'Fanessa House', location: 'West Jakarta', area: '244.8m²', year: '2026',
    intro: ['Shaped by angled stone-textured frames and deep matte-black recesses, this three-story urban house treats a compact', 'lot through vertical depth and sharp restraint. Slim bands of linear light trace its folded edges, turning dark surfaces into quiet relief.'],
    heading: 'Monolith & Light',
    story: 'Seen from the street, the elevation rises as an interlocking composition of rough, charcoal stone-textured planes and projected matte-black boxes. Overhead, a sharply canted hood angles across the upper floor, balancing a cantilevered dark frame and recessed glass balcony below, while crisp linear LED strips slice diagonally through the heavy geometry. At the middle level, deep shadows shelter angled light accents alongside greenery climbing from within the structure. Grounded by a matte-black expanded-metal gate, vertical slats, and concrete planter boxes softened by tropical foliage, the facade balances bold sculptural weight with controlled privacy.',
    materials: [['Primary Mass', 'Textured Stone Coating (Addstone)'], ['Secondary Frames', 'Matte Black ACP & Panel'], ['Glazing & Railing', 'Tempered Glass (10mm)'], ['Gate & Screen', 'Black Expanded Metal'], ['Lighting Accent', 'Recessed Linear LED']],
    hero: image('79928eebdfb6c9a1', 'Facade View', true, 'contain'),
    gallery: drawings('19dc54579e0f27c6', 'e03b5fc2dc045a5d', '0ed2dd54ec94b76c', 'd6877e8f4d58bc21'),
  },
  {
    id: 'gerry-house', node: '2083:142', title: 'Gerry House', location: 'Balikpapan, East Kalimantan', area: '554,4m²', year: '2026',
    intro: ['Defined by leaning concrete portals and weathered rust-toned cladding, this residence frames daily', 'life between raw weight and quiet shadow. Deep recesses soften the tropical sun, opening selectively toward surrounding gardens and sky.'],
    heading: 'Sculpted Elevation',
    story: 'From the street, the elevation pairs two stepped, leaning concrete portals set above a low perimeter wall. Deeply recessed weathered panels and slim corner glazing sit within each frame, softening direct sunlight while maintaining privacy from the road. Below, a diagonal concrete band cuts across the base beside a matte-black gate and recessed entry portal, guiding arrival with quiet clarity. Warm linear lighting grazes the horizontal and angled joints, bringing subtle depth and balance to the raw surfaces.',
    materials: concrete,
    hero: image('820ed0d5c2cb4ef3', 'Facade View'),
    index: image('820ed0d5c2cb4ef3', 'Facade View', false, 'fill', ['-13.51%', '0.06%', '176.72%']),
    gallery: drawings('b0c44d9972a4e192', 'a581185088766d33', '181ceca5f21eb40a', '87b9c979eba29b5f'),
  },
  {
    id: 'dry-garden', node: '2072:860', title: 'Dry Garden RT House', location: 'Jatiwarna, Bekasi', area: '64.2 m²', year: '2026',
    intro: ['Modern minimalist Dry Garden concept presents a functional lounge area on a wooden deck,', 'complete with a harmonious neutral-toned outdoor furniture set.'],
    heading: 'Landscape Composition',
    story: 'The modern minimalist Dry Garden concept is designed as a functional outdoor sanctuary that unites a comfortable lounging area with strong, characterful landscape aesthetics. Taking advantage of the open sky alongside partial shelter from a black-framed glass canopy, the design creates a relaxing space that feels airy, clean, and low-maintenance while serving as a primary visual accent for the surrounding interior spaces.',
    materials: [['Flooring', 'Pebble Floor, Decking'], ['Walls', 'Andesit stones'], ['Sand & Stones', 'Raked sand and Kinds of Stones'], ['Plants', 'Japanese Bamboo, Bonsai, Tabebuya Tree'], ['Furniture', 'Woven Rope']],
    hero: image('b064be4d3ff2dcba', 'Side View'), heroLabel: 'Backyard area',
    index: image('f7acfb8bbd8e178a', 'Front View', false),
    gallery: [image('f7acfb8bbd8e178a', 'Front View', false), image('25098e14be3a22b0', 'Side View', false, 'fill', ['-27.86%', '-0.06%', '176.68%']), image('41b57d2acc11a424', 'View inside'), image('781080732345a815', 'Front View Night', false), image('6a5ddd2db73ddb6e', 'Side View Night', false)],
  },
  {
    id: 'neta-house', node: '2091:79', title: 'Neta House', location: 'Senayan, South Jakarta', area: '19m²', year: '2025',
    intro: ['Organized around a single sweeping curve, this compact mezzanine bedroom pairs a raised sleeping loft with a sheltered dressing', 'alcove below. Soft blush planes, arched millwork, and warm wood treads balance playful character with calm, practical order.'],
    heading: 'Kids Mezzanine Bedroom',
    story: 'Seen from the entrance, a circular cut-out frames the lower wardrobe alcove, turning the underside of the sleeping loft into a quiet dressing zone lined with arched mirror doors, built-in open shelving, and a patterned round rug. Soft indirect LED strips trace the recessed shelves, curved platform edge, and each stair tread, guiding movement up the winding staircase alongside a slim polished-steel handrail. Above, the raised platform holds a compact bed backed by scalloped blush panels and a muted hot-air balloon mural, set against a dark door frame and full-height glazed opening that brings natural daylight into the room.',
    materials: [['Primary Millwork', 'Matte Blush Pink & Cream Finish'], ['Flooring & Treads', 'Light Wood Plank Finish'], ['Mirror & Hardware', 'Arched Mirror & Brass Pulls'], ['Railing', 'Polished Stainless Steel'], ['Lighting Accent', 'Recessed Linear LED']],
    hero: image('8b2fcb82f823f61f', 'View 1', true, 'fill'),
    index: image('7d0c04a4ca5f4024', 'view 4', false),
    gallery: [image('0cea3e9872a2c3e0', 'View 2'), image('136a55f782dbc002', 'View 3'), image('7d0c04a4ca5f4024', 'view 4', true, 'contain')],
  },
  {
    id: 'virly-house', node: '2087:274', title: 'Virly House', location: 'Sentul, Bogor', area: '56,4m²', year: '2025',
    intro: ['Taupe paneling, warm wood flooring, and smoked-glass wardrobes shape a compact bedroom built around quiet contrast.', 'Concealed light along the mirror and shelving keeps the room calm from morning through evening.'],
    heading: 'Quiet Contrast',
    story: 'One continuous wall ties sleeping, dressing, and storage into a single composed plane. Matte taupe panels with crisp vertical grooves frame the upholstered bed, transitioning smoothly into fluted slats behind a rounded backlit mirror and compact floating vanity. Adjacent, a full-height wardrobe pairs matte white doors with black-framed tinted glass lit gently from within, while a side mirror and slender pendant lamps extend the sense of depth across the room. Facing the bed, dark drapery and sheer curtains filter daylight behind a low white-and-timber console, anchoring daily rest without visual clutter.',
    materials: concrete,
    hero: image('e495f109997212e7', 'View 1', true, 'fill'),
    index: image('aad86227ad0324d9', 'View 2', false),
    gallery: [image('aad86227ad0324d9', 'View 2', true, 'contain'), image('8a34303a010086fe', 'View 3', false, 'fill', ['-61.09%', '0%', '222.22%']), image('45961a5a7f53d189', 'View 4', false, 'fill', ['-61.14%', '-0.01%', '222.22%']), image('085415da52477871', 'View 5', true, 'contain')],
  },
]
