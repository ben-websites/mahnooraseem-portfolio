/* MAHNOOR ASEEM — Portfolio data model featuring ALL 20 individual artworks directly */

export const PROFILE = {
  firstName: 'Mahnoor',
  lastName: 'Aseem',
  fullName: 'Mahnoor Aseem',
  role: 'Graphic Designer · Adobe Creative Specialist · Video & Photo Editor',
  city: 'Karachi',
  cityShort: 'KHI',
  country: 'Pakistan',
  tz: 'Asia/Karachi',
  email: 'mahnooraseem36@gmail.com',
  phone: '0314 1047060',
  website: 'mahnooraseem.com',
  availability: 'Open to Graphic Design & Video/Photo Editing internships',
  bioShort:
    'Creative and detail-driven Graphic Designer specializing in the Adobe Creative Cloud suite, photo retouching, and video editing. Based in Karachi, Pakistan.',
  bioFull:
    'Creative and detail-driven Graphic Designer specializing in the Adobe Creative Cloud suite, photo retouching, and video editing. Experienced in turning ideas into clean, scroll-stopping visuals across brand identity, posters, social media campaigns, and short-form reels.',
};

export const DISCIPLINES = ['Brand Posters', 'Social Media', 'Billboards', 'Movie Posters'];

const RAW_ARTWORKS = [
  // Row 1: Strong visual openers across all 4 categories
  {
    slug: 'mood-serum',
    client: 'MOOD Skincare',
    title: 'Hydrating Serum — 30 ml',
    year: 2026,
    disciplines: ['Brand Posters'],
    heroImage: '/work/mood-serum.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Lightroom',
    format: '1:1 Editorial Product Poster',
    dek: 'Minimalist skincare poster built around warm stone neutrals, soft shadow streaks, frosted glass isolation, and calm serif hierarchy.',
    summary:
      'Designed to stand apart from noisy discount ads, this composition uses generous negative space, pedestal framing, and subtle neutral grading so the bottle breathes first.',
    metric: { n: 100, unit: '%', label: 'Non-destructive Photoshop layers' },
  },
  {
    slug: 'the-last-departure',
    client: 'Movie Poster',
    title: 'The Last Departure',
    year: 2026,
    disciplines: ['Movie Posters'],
    heroImage: '/work/the-last-departure.jpg',
    heroRatio: '2 / 3',
    tools: 'Adobe Photoshop',
    format: '2:3 Theatrical Key Art',
    dek: 'Double-exposure drama poster blending a side-profile portrait with a receding figure walking away in weathered monochrome and muted crimson.',
    summary:
      'Layered masks, subtle film grain, and controlled vignette grading merge portraiture with narrative silence into a single theatrical one-sheet frame.',
    metric: { n: 2, unit: ':3', label: 'Standard movie poster ratio' },
  },
  {
    slug: 'alkaram-billboard',
    client: 'Alkaram',
    title: 'Winter Collection — Flat 25%',
    year: 2026,
    disciplines: ['Billboards', 'Brand Posters'],
    heroImage: '/work/alkaram-billboard.jpg',
    heroRatio: '3 / 2',
    tools: 'Photoshop, Illustrator',
    format: 'Landscape Outdoor Billboard',
    dek: 'Warm editorial fashion billboard balancing three cutout models against botanical shadows with script and bold sale hierarchy.',
    summary:
      'Engineered for three-second roadside legibility, keeping jewel-toned winter outfits crisp beside the high-contrast FLAT 25% callout.',
    metric: { n: 3, unit: 's', label: 'Target glance readability' },
  },
  {
    slug: 'starbucks-latte',
    client: 'Starbucks',
    title: 'Caffè Latte Splash',
    year: 2026,
    disciplines: ['Social Media', 'Brand Posters'],
    heroImage: '/work/starbucks-latte.jpg',
    heroRatio: '1 / 1',
    tools: 'Adobe Photoshop',
    format: '1:1 Beverage Campaign',
    dek: 'Diagonal cream-and-emerald split framed with swirling milk splashes, crystal ice cubes, and floating roasted coffee beans.',
    summary:
      'Splash assets are layered behind and in front of the cup for convincing 3D depth while keeping the wordmark clean and centered.',
    metric: { n: 3, unit: 'D', label: 'Layered splash depth' },
  },
  {
    slug: 'the-puppets-game',
    client: 'Movie Poster',
    title: 'The Puppet’s Game',
    year: 2026,
    disciplines: ['Movie Posters'],
    heroImage: '/work/the-puppets-game.jpg',
    heroRatio: '2 / 3',
    tools: 'Adobe Photoshop',
    format: '2:3 Thriller Key Art',
    dek: 'Surreal monochrome chessboard depth with marionette strings, giant reaching hand, suspended playing cards, and bold crimson title lockup.',
    summary:
      'Built from multiple masked composites tied together with atmospheric mist, floor reflections, and stark black-white-red contrast.',
    metric: { n: 35, unit: '+', label: 'Composited Photoshop layers' },
  },
  {
    slug: 'cities-dubai',
    client: 'Cities Dubai',
    title: 'Eau De Parfum',
    year: 2026,
    disciplines: ['Brand Posters'],
    heroImage: '/work/cities-dubai.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Illustrator',
    format: '1:1 Luxury Fragrance Poster',
    dek: 'Warm desert sunset skyline seamlessly blended around an amber glass perfume bottle with gilded serif typography and emblem.',
    summary:
      'Color-matched golden dusk highlights wrap around the bottle so the etched skyline silhouette feels integrated directly inside the glass.',
    metric: { n: 100, unit: '%', label: 'Matched dusk color grade' },
  },
  {
    slug: 'dunkin-trio',
    client: 'Dunkin’ Donuts',
    title: 'Trio Dose Campaign',
    year: 2026,
    disciplines: ['Social Media'],
    heroImage: '/work/dunkin-trio.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Canva',
    format: '1:1 Food Social Poster',
    dek: 'Stacked donut tower surrounded by floating strawberries, Oreo crumbs, chocolate blocks, and layered pink/orange display type.',
    summary:
      'High-energy sweet palette using overlapping typography and dynamic ingredient cutouts to capture immediate appetite appeal in feeds.',
    metric: { n: 1, unit: ':1', label: 'Social campaign format' },
  },
  {
    slug: 'ferrari-billboard',
    client: 'Ferrari',
    title: '488 Pista — Build for Passion',
    year: 2026,
    disciplines: ['Billboards'],
    heroImage: '/work/ferrari-billboard.jpg',
    heroRatio: '16 / 9',
    tools: 'Photoshop, Illustrator',
    format: '16:9 Automotive Billboard',
    dek: 'Dynamic red-and-white automotive billboard pairing side-profile geometry with ghosted front views and crisp performance specs.',
    summary:
      'Clean horizontal dividers highlight 720 HP, 340 km/h, and 2.85s acceleration inside a perspective-matched daylight billboard mockup.',
    metric: { n: 720, unit: 'HP', label: 'Featured spec callout' },
  },
  {
    slug: 'the-haunted-house',
    client: 'Movie Poster',
    title: 'The Haunted House',
    year: 2026,
    disciplines: ['Movie Posters'],
    heroImage: '/work/the-haunted-house.jpg',
    heroRatio: '2 / 3',
    tools: 'Adobe Photoshop',
    format: '2:3 Horror Key Art',
    dek: 'Cold cyan-blue horror key art balancing deep stairwell shadows with a solitary silhouette in the doorway and distressed title type.',
    summary:
      'Cool atmospheric grading isolates the frightened subject on the right while guiding the eye back toward the illuminated doorway.',
    metric: { n: 2, unit: ':3', label: 'Standard one-sheet format' },
  },
  {
    slug: 'fanta-orange',
    client: 'Fanta',
    title: 'Fresh Orange Slice',
    year: 2026,
    disciplines: ['Social Media', 'Brand Posters'],
    heroImage: '/work/fanta-orange.jpg',
    heroRatio: '1 / 1',
    tools: 'Adobe Photoshop',
    format: '1:1 Manipulation Poster',
    dek: 'Playful sliced-can manipulation revealing fresh orange cross-sections wrapped in liquid splashes and alternating outline/solid type.',
    summary:
      'Perspective-warped citrus slices sit precisely inside the cut metal rims for a surreal, high-contrast summer beverage visual.',
    metric: { n: 100, unit: '%', label: 'Custom masked manipulation' },
  },
  {
    slug: 'iphone-18-pro',
    client: 'Apple Concept',
    title: 'iPhone 18 Pro — Deep-Red',
    year: 2026,
    disciplines: ['Billboards', 'Brand Posters'],
    heroImage: '/work/iphone-18-pro.jpg',
    heroRatio: '3 / 2',
    tools: 'Photoshop, Illustrator',
    format: 'Landscape Tech Billboard',
    dek: 'High-contrast flagship smartphone billboard built on deep crimson gradients, crisp hardware reflection, and minimal headline hierarchy.',
    summary:
      'Restrained copy keeps the entire visual focus on the deep-red camera array and metallic specular highlights.',
    metric: { n: 3, unit: 's', label: 'Roadside legibility target' },
  },
  {
    slug: 'sonic-core',
    client: 'Sonic Core',
    title: 'Smart Watch Showcase',
    year: 2026,
    disciplines: ['Brand Posters'],
    heroImage: '/work/sonic-core.jpg',
    heroRatio: '1 / 1',
    tools: 'Adobe Photoshop',
    format: '1:1 Product Ad Poster',
    dek: 'Monochrome matte tech showcase positioning a black smartwatch atop a sculpted geometric plinth under soft top-right rim light.',
    summary:
      'Dark charcoal radial lighting pairs with crisp sans-serif feature callouts for a sleek, modern wearable ad.',
    metric: { n: 1, unit: ':1', label: 'Digital ad canvas' },
  },
  {
    slug: 'pasta-poster',
    client: 'Italian Kitchen',
    title: 'Pasta — Taste of Italy',
    year: 2026,
    disciplines: ['Social Media'],
    heroImage: '/work/pasta-poster.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Illustrator',
    format: '1:1 Editorial Food Graphic',
    dek: 'Split-circle editorial food poster showcasing Penne Arrabiata and Creamy Alfredo with curved labels and warm cream ground.',
    summary:
      'Deep burgundy and forest-green circular frames separate the two dishes cleanly while fresh basil leaves break the edges for depth.',
    metric: { n: 2, unit: '', label: 'Featured Italian dishes' },
  },
  {
    slug: 'the-obsession',
    client: 'Movie Poster',
    title: 'The Obsession',
    year: 2026,
    disciplines: ['Movie Posters'],
    heroImage: '/work/the-obsession.jpg',
    heroRatio: '2 / 3',
    tools: 'Adobe Photoshop',
    format: '2:3 Psychological Thriller',
    dek: 'Layered thriller portrait framed by reaching hands, frosted-glass silhouettes, red-string accents, and chess pieces with a dark rose.',
    summary:
      'Subtle teal-and-crimson color contrast ties the emotional upper portrait to the symbolic chessboard billing block below.',
    metric: { n: 40, unit: '+', label: 'Blended mask & tone layers' },
  },
  {
    slug: 'lays-billboard',
    client: 'Lay’s',
    title: 'Crunch Alert — 20% Extra',
    year: 2026,
    disciplines: ['Billboards', 'Social Media'],
    heroImage: '/work/lays-billboard.jpg',
    heroRatio: '3 / 2',
    tools: 'Photoshop, Illustrator',
    format: 'Landscape FMCG Billboard',
    dek: 'Playful lime-green outdoor billboard bursting with floating chips, sliced onions, sour cream accents, and bold offer typography.',
    summary:
      'Strong green monochrome framing keeps the pack hero oversized and readable alongside the punchy red 20% EXTRA highlight.',
    metric: { n: 20, unit: '%', label: 'Promo highlight callout' },
  },
  {
    slug: 'headphones-poster',
    client: 'Wireless Audio',
    title: 'Sound Beyond Limits',
    year: 2026,
    disciplines: ['Brand Posters', 'Social Media'],
    heroImage: '/work/headphones-poster.jpg',
    heroRatio: '1 / 1',
    tools: 'Adobe Photoshop',
    format: '1:1 Audio Product Poster',
    dek: 'Cobalt-blue studio angle with reflective surface shadow, gradient display headline, and rounded pill feature callouts.',
    summary:
      'A crisp diagonal background split separates the light sky upper headline from the deep-blue grounded product plane.',
    metric: { n: 4, unit: '', label: 'Core feature badges' },
  },
  {
    slug: 'pizza-poster',
    client: 'Food Promo',
    title: 'Cheesy Pepperoni Pizza',
    year: 2026,
    disciplines: ['Social Media'],
    heroImage: '/work/pizza-poster.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Canva',
    format: '1:1 Social Media Promo',
    dek: 'Bold crimson-and-mustard geometric food poster anchored by crisp top-down pizza photography and chunky display typography.',
    summary:
      'High-saturation warm colors maximize food appeal while the amber diagonal ribbon draws attention straight to the circular plate.',
    metric: { n: 1, unit: ':1', label: 'Ready-to-post social tile' },
  },
  {
    slug: 'the-unseen',
    client: 'Movie Poster',
    title: 'The Unseen',
    year: 2026,
    disciplines: ['Movie Posters'],
    heroImage: '/work/the-unseen.jpg',
    heroRatio: '2 / 3',
    tools: 'Adobe Photoshop',
    format: '2:3 Crime Thriller Key Art',
    dek: 'Gritty crime-thriller key art combining dramatic staircase shadow projection, weathered wall texture, and layered crime-scene tape.',
    summary:
      'Foreground tape crosses over the textured stairwell at an angle to create instant depth and suspense behind the distressed title.',
    metric: { n: 2, unit: ':3', label: 'Standard one-sheet ratio' },
  },
  {
    slug: 'mountain-dew-billboard',
    client: 'Mountain Dew',
    title: 'Yaar Hain Tou Paar Hain',
    year: 2026,
    disciplines: ['Billboards'],
    heroImage: '/work/mountain-dew-billboard.jpg',
    heroRatio: '3 / 2',
    tools: 'Adobe Photoshop',
    format: 'Landscape Ice Composite',
    dek: 'Alpine mountain composite billboard bursting with crushed ice cubes, fresh mint leaves, splashing water, and electric lime lettering.',
    summary:
      'Layered ice highlights and cool cyan mountain tones frame the dark can cleanly for high-energy outdoor visibility.',
    metric: { n: 100, unit: '%', label: 'Composite outdoor scene' },
  },
  {
    slug: 'burger-poster',
    client: 'Fast Food',
    title: 'Cheese Burger Promo',
    year: 2026,
    disciplines: ['Social Media'],
    heroImage: '/work/burger-poster.jpg',
    heroRatio: '1 / 1',
    tools: 'Photoshop, Canva',
    format: '1:1 Promotional Food Ad',
    dek: 'High-contrast golden promo poster featuring dynamic sauce splashes, starburst Rs 99 price badge, and clear order callout footer.',
    summary:
      'Subtle repeated background typography adds editorial rhythm behind the stacked double-patty cheese burger cutout.',
    metric: { n: 99, unit: 'PKR', label: 'Featured promo offer' },
  },
];

// Expand each artwork cleanly into a full editorial CasePage structure (all 20 artworks)
export const PROJECTS = RAW_ARTWORKS.map((a) => {
  const categoryLead = a.disciplines[0];
  return {
    ...a,
    city: 'Karachi',
    stripImage: a.heroImage,
    deep: true,
    meta: {
      Category: a.disciplines.join(', '),
      Tools: a.tools,
      Format: a.format,
      Year: String(a.year),
      Designer: 'Mahnoor Aseem',
    },
    chapters: [
      {
        label: 'The brief',
        title: `${a.client}: framing the core idea.`,
        body: [
          a.dek,
          `Created as part of Mahnoor Aseem’s ${categoryLead.toLowerCase()} collection, this piece focuses on immediate hierarchy, clean silhouette separation, and clear visual tone.`,
        ],
      },
      {
        label: 'The craft',
        title: `Built in ${a.tools}.`,
        body: [
          a.summary,
          'Every element — lighting, shadow falloff, background tone, and typographic alignment — was layered non-destructively so color balance and composition stay crisp at full resolution.',
        ],
      },
      {
        label: 'The finish',
        title: 'Color, contrast & final export.',
        body: [
          `Balanced for ${a.format.toLowerCase()}, the finished artwork preserves edge sharpness and tonal harmony across both desktop and mobile screens.`,
        ],
      },
    ],
    quote: {
      text: `${a.title} pairs clean visual hierarchy with atmosphere — letting the subject speak in the first second.`,
      by: `Design Note — ${a.client} (${a.year})`,
    },
    outcomes: [
      a.metric,
      { n: 100, unit: '%', label: 'Original layered composition' },
      { n: 20, unit: '', label: 'Artworks in portfolio archive' },
    ],
    credits: [
      'Design & Manipulation — Mahnoor Aseem',
      `Primary Software — ${a.tools}`,
      `Format — ${a.format}`,
      `Category — ${a.disciplines.join(' + ')}`,
    ],
  };
});

export const METHOD = [
  {
    n: 'I',
    name: 'Brief',
    media: '/work/mood-serum.jpg',
    body: 'Every visual begins with understanding the message, the audience, and the single emotion or action the frame needs to trigger in under two seconds.',
  },
  {
    n: 'II',
    name: 'Compose',
    media: '/work/alkaram-billboard.jpg',
    body: 'Hierarchy, grid, negative space, and typography are blocked out first — making sure headlines stay crisp whether viewed on a phone screen or a roadside billboard.',
  },
  {
    n: 'III',
    name: 'Craft',
    media: '/work/starbucks-latte.jpg',
    body: 'Clean cutouts, layered photo manipulation, liquid splashes, custom masks, and non-destructive lighting built carefully inside Adobe Photoshop and Illustrator.',
  },
  {
    n: 'IV',
    name: 'Grade',
    media: '/work/the-last-departure.jpg',
    body: 'Final color grading, subtle grain, contrast balance, and export optimization across Lightroom, Premiere Pro, and After Effects so every pixel feels intentional.',
  },
];

export const TOOLKIT = [
  {
    name: 'Adobe Photoshop',
    role: 'Photo retouching, compositing, manipulation, background cleanup & color grading',
    category: 'Design',
    media: '/work/the-last-departure.jpg',
  },
  {
    name: 'Adobe Illustrator',
    role: 'Vector graphics, logos, icons, typography, posters & print-ready brand assets',
    category: 'Design',
    media: '/work/alkaram-billboard.jpg',
  },
  {
    name: 'Adobe Premiere Pro',
    role: 'Video editing, rhythmic cuts, smooth transitions, subtitles & audio syncing',
    category: 'Motion',
    media: '/work/ferrari-billboard.jpg',
  },
  {
    name: 'Adobe After Effects',
    role: 'Motion graphics, animated title cards, kinetic typography & social reels',
    category: 'Motion',
    media: '/work/starbucks-latte.jpg',
  },
  {
    name: 'Adobe Lightroom',
    role: 'Batch photo editing, exposure balance, tone curves & custom color presets',
    category: 'Photo',
    media: '/work/mood-serum.jpg',
  },
  {
    name: 'Adobe InDesign',
    role: 'Multi-page editorial layouts, brochures, presentations & structured print design',
    category: 'Design',
    media: '/work/pasta-poster.jpg',
  },
  {
    name: 'Canva Pro & CapCut',
    role: 'Rapid social campaign assets, carousels, short-form vertical reels & templates',
    category: 'Motion',
    media: '/work/dunkin-trio.jpg',
  },
];

export const EDUCATION = [
  {
    period: '2025 – Present',
    degree: 'Computer Science',
    school: 'Pace College, Karachi',
    note: 'Combining structured technical thinking with creative visual design.',
  },
  {
    period: '2024 – 2025',
    degree: 'Matriculation & Intermediate',
    school: 'Creek High School, Karachi',
    note: 'Completed secondary education while developing hands-on Adobe Creative Cloud skills.',
  },
];

export const PRINCIPLES = [
  { n: '01', text: 'Clarity before decoration, every time.' },
  { n: '02', text: 'Typography carries half the voice of a poster.' },
  { n: '03', text: 'Non-destructive layers keep every idea flexible.' },
  { n: '04', text: 'Color should set the mood before a single word is read.' },
  { n: '05', text: 'Show up on schedule, take feedback well, polish the details.' },
];

export const STRENGTHS = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'Adobe Lightroom',
  'Adobe InDesign',
  'Canva Pro',
  'CapCut',
  'Color Theory',
  'Typography',
  'Visual Storytelling',
  'Photo Retouching',
  'Poster Design',
  'Social Media Graphics',
  'Team Collaboration',
  'MS Office Suite',
];

export const NOW = [
  'Brand Identity Posters',
  'Outdoor Billboard Campaigns',
  'Cinematic Movie Key Art',
  'Adobe Creative Cloud Craft',
  'Photo Retouching & Grading',
  'Short-Form Reels & Motion',
];

export const JOURNAL = [
  {
    slug: 'social-media-poster-series',
    n: '01',
    title: 'Building cohesive food & brand campaigns for social feeds',
    topic: 'Campaigns',
    city: 'Karachi',
    date: 'December 2026',
    readMin: 3,
    author: 'Mahnoor Aseem',
    media: '/work/dunkin-trio.jpg',
    dek: 'Notes on balancing appetite appeal, bold display typography, and consistent color palettes across multi-post food and beverage series.',
    pullQuote: 'In a fast-scrolling feed, contrast and spacing do the talking long before anyone reads the caption.',
    body: [
      'Across the Dunkin’ Donuts, Cheesy Pepperoni Pizza, Pasta, and Burger posters, the goal was to make every product jump off the screen using strong complementary colors and clean focal isolation.',
      'By pairing heavy display headlines with crisp top-down photography and floating ingredients — chocolate blocks, strawberries, basil leaves, or sauce splashes — each graphic earns depth without feeling cluttered.',
      'Working inside Adobe Photoshop and Illustrator alongside Canva makes it easy to adapt one campaign look across square posts, stories, and promotional banners.',
    ],
  },
  {
    slug: 'double-exposure-movie-posters',
    n: '02',
    title: 'Atmosphere and double exposure in thriller key art',
    topic: 'Manipulation',
    city: 'Karachi',
    date: 'November 2026',
    readMin: 4,
    author: 'Mahnoor Aseem',
    media: '/work/the-last-departure.jpg',
    dek: 'How lighting shafts, restrained monochrome palettes, and a single muted crimson accent turn stock elements into theatrical film posters.',
    pullQuote: 'Shadows create curiosity; the viewer’s imagination always finishes the frame.',
    body: [
      'When designing The Last Departure, The Haunted House, The Puppet’s Game, The Obsession, and The Unseen, I focused on mood first and effects second.',
      'Each poster begins by establishing a clear light direction and tonal palette — dusty charcoal for drama, cold slate blue for horror, stark black-and-red for psychological suspense.',
      'Non-destructive masks, feathered fog brushes, subtle grain overlays, and custom-spaced serif title lockups pull separate images into a single believable world.',
    ],
  },
  {
    slug: 'designing-for-billboards',
    n: '03',
    title: 'Three-second hierarchy for outdoor billboard campaigns',
    topic: 'Outdoor',
    city: 'Karachi',
    date: 'October 2026',
    readMin: 3,
    author: 'Mahnoor Aseem',
    media: '/work/alkaram-billboard.jpg',
    dek: 'Lessons learned from translating fashion, automotive, and consumer-tech visuals onto large-format roadside billboards.',
    pullQuote: 'Out-of-home design rewards restraint: one bold hero subject, one readable headline, zero noise.',
    body: [
      'Billboards live in bright daylight, traffic, and motion. On the Alkaram Winter Collection, Ferrari 488 Pista, iPhone 18 Pro, Lay’s, and Mountain Dew series, every element was scaled for instant distance readability.',
      'Strong color blocking separates copy zones cleanly from photography, while realistic perspective mockups confirm that contrast holds up under overhead floodlights.',
    ],
  },
  {
    slug: 'adobe-workflow-retouching-to-reels',
    n: '04',
    title: 'From raw photo retouching to short-form reels',
    topic: 'Workflow',
    city: 'Karachi',
    date: 'September 2026',
    readMin: 3,
    author: 'Mahnoor Aseem',
    media: '/work/mood-serum.jpg',
    dek: 'How combining Photoshop, Lightroom, Premiere Pro, and After Effects keeps still graphics and video edits feeling like one visual language.',
    pullQuote: 'Color grading is the quiet thread that connects a hero poster to its motion reel.',
    body: [
      'Starting with exposure balance and tone curves in Lightroom gives photography a consistent foundation before moving into Photoshop for retouching, cleanup, and compositing.',
      'When a campaign moves into video, Premiere Pro and After Effects carry that exact palette forward through rhythmic cuts, animated title cards, kinetic typography, and crisp audio syncing.',
    ],
  },
];

export const FAQ = [
  {
    q: 'Are you available for internships or freelance projects?',
    a: 'Yes. I am actively seeking Graphic Design and Video/Photo Editing internships as well as freelance poster, brand visual, and social media projects in Karachi or remote.',
  },
  {
    q: 'Which tools do you work with most?',
    a: 'My core toolkit is the Adobe Creative Cloud suite — Photoshop, Illustrator, Premiere Pro, After Effects, Lightroom, and InDesign — complemented by Canva Pro and CapCut for rapid social assets.',
  },
  {
    q: 'What types of design work do you specialize in?',
    a: 'Promotional posters, outdoor billboard layouts, cinematic movie key art, social media campaigns, photo retouching and color grading, and short-form promotional reels.',
  },
  {
    q: 'How can we get in touch or request my CV?',
    a: 'Fill out the quick letter above, email me directly at mahnooraseem36@gmail.com, or call/message 0314 1047060. I reply promptly.',
  },
];
