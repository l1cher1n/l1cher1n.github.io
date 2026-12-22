/* ------------------------------------------------------------------
   Li-Cherin portfolio: all editable content lives in this file.
   Add a project = add one object to LC.projects. Pages update themselves.
   Add a picture = add one line to LC.gallery.
   Anything marked draft: true shows an "update coming soon" note.
------------------------------------------------------------------- */
window.LC = window.LC || {};

LC.contact = {
  // Fill in url / label when ready. Empty url = shown as "coming soon".
  facebook: { label: 'ng.l.phuong.khanh', url: 'https://www.facebook.com/ng.l.phuong.khanh/' },
  linkedin: { label: 'khanhnguyenl3ph', url: 'https://www.linkedin.com/in/khanhnguyenl3ph/' },
  github:   { label: 'l1cher1n', url: 'https://github.com/l1cher1n' },
  tiktok:   { label: 'Coming soon', url: '' },
  email:    { label: 'Coming soon', url: '' } // e.g. { label: 'hello@licherin.com', url: 'mailto:hello@licherin.com' }
};

LC.paths = {
  art: { name: 'Illustrator', href: 'illustrator.html', label: 'Illustration & commissions' },
  ba:  { name: 'Business Analyst', href: 'business-analyst.html', label: 'IT use cases' }
};

/* Gallery pictures. Each needs two files in assets/img/art: name.webp (large) and name-s.webp (small).
   w and h are the size of the large file. Each inner list is one row.
   The home page shows the first row of "illustration". */
LC.gallery = {
  illustration: [
    [
      { img: 'lily-swan', w: 1131, h: 1600, alt: 'Character with long silver hair and pink lilies, holding a small white swan' },
      { img: 'star-light', w: 1600, h: 1600, alt: 'Blue-haired character in a white hat, reaching towards a bright light' },
      { img: 'window-light', w: 1118, h: 1600, alt: 'Long-haired student brushing their hair beside a sunlit window' },
      { img: 'ruby-horns', w: 1131, h: 1600, alt: 'Teal-haired character with black horns, gold jewellery and red heart gems' }
    ],
    [
      { img: 'cat-hood', w: 1131, h: 1600, alt: 'Pink-haired character in a lilac cat hood, with a chibi doll on one shoulder' },
      { img: 'moon-hydrangea', w: 1600, h: 1600, alt: 'Violet-haired character with a gold crescent crown, under a full moon and hydrangeas' },
      { img: 'blue-flowers', w: 1131, h: 1600, alt: 'Blue-haired character in a beret, holding blue flowers inside an ornate frame' },
      { img: 'violet-bow', w: 1131, h: 1600, alt: 'Violet-haired elf with red eyes and a large black bow' }
    ]
  ],
  design: [
    [
      { img: 'sheet-butterfly', w: 2000, h: 1397, alt: 'Character sheet: pink hair, pearls and butterfly wings, with front view, back view and colour palette' },
      { img: 'sheet-winter', w: 1131, h: 1600, alt: 'Winter outfit design: violet-haired elf in a white coat with red bows and colour swatches' }
    ],
    [
      { img: 'sheet-gothic', w: 2000, h: 1397, alt: 'Character sheet: pink-haired character in dark gothic clothes, with and without a fur-trimmed coat, and colour palette' },
      { img: 'sheet-mitsuko', w: 2000, h: 1444, alt: 'Character sheet for Mitsuko: school uniform in colour, blazer version in line art, face sketch and chibi sketch' }
    ]
  ]
};

LC.projects = [
  {
    slug: 'altergether',
    title: 'ALTERgether',
    path: 'ba',
    category: 'Hackathon prototype',
    year: '2026',
    status: 'Prototype',
    featured: true,
    team: true, // "What we did" instead of "What I did"
    cover: 'assets/img/alter-cover.webp',
    // colours of this project's page, taken from its logo; leave theme out to keep the moss look
    theme: {
      bg: '#FAF0E8', card: '#FFFAF5', tile: '#F5E6DA', ink: '#2A231C', soft: '#54493D', accent: '#00745A',
      wash: ['#F6C000', '#008A6C', '#EA6018', '#E40036'] // four brand colours
    },
    summary: 'A portal for donating scam messages to one named researcher, and taking that access back at any time.',
    role: 'User needs analysis and solution brainstorming, in a team of four',
    tools: 'Next.js, TideCloak, TypeScript',
    format: 'Prototype website with synthetic data, RMIT Hackathon 2026 (22–23 October)',
    mine: [
      'Analysed what the users need.',
      'Brainstormed the solution with the team.',
      'Brainstormed the website.'
    ],
    problem: 'Researchers who study scams need the original wording, in English, Vietnamese or a mix of both. But a forwarded scam can contain the donor’s bank details, phone number or a friend’s name. In a typical portal, whoever runs the server holds the key, so donors have to trust every administrator.',
    needs: [
      ['As a donor, I want to choose exactly what I share, with whom and why.', 'One message, one named researcher and one stated purpose per donation.'],
      ['As a donor, I want to keep my message private from the people who run the website.', 'The message is encrypted in the browser, and the server stores only the encrypted text.'],
      ['As a donor, I want to change my mind.', 'The donor can withdraw access. The site also says what withdrawal cannot undo: anything already read.'],
      ['As a researcher, I want the original wording.', 'The text is shared as written, with Vietnamese accents kept, and is not translated.']
    ],
    what: 'A consent-based portal. Each donation is one decision: one message, one named researcher, one stated purpose, and the donor can withdraw it.',
    did: [
      'Designed the flow around consent: choose, confirm the researcher, share, withdraw.',
      'Built a prototype website with TideCloak sign-in, six synthetic messages and a simulated demo that needs no account.',
      'Ran a typical administrator-controlled portal through 10 checks, to show where it fails donors.',
      'Wrote down the known limits of the design.'
    ],
    steps: ['User needs', 'Ideas', 'Prototype', 'Checks', 'Demo'],
    outcome: [
      'The administrator-controlled portal failed 5 of the 10 checks. For example, one administrator could give themselves access to a message.',
      'In the simulated demo, the chosen researcher could read the message, the other researcher was refused, and access stopped after withdrawal.',
      'All 29 automated tests passed on the submitted version.',
      'Not tested yet: the flow with real accounts, and whether real donors and researchers find it useful.'
    ],
    link: { label: 'View the code on GitHub', url: 'https://github.com/dagoathimself/RMT_SGS_ALTERgether_C2' },
    gallery: [
      { src: 'assets/img/alter-site.webp', alt: 'The prototype website', tone: 'paper' },
      { src: 'assets/img/alter-problem.webp', alt: 'The problem: in a typical portal, whoever runs the server holds the key', tone: 'paper' },
      { src: 'assets/img/alter-flow.webp', alt: 'Design walkthrough: the chosen researcher can read, the other is refused', tone: 'paper' },
      { src: 'assets/img/alter-results.webp', alt: 'What the team had verified by the deadline', tone: 'paper' }
    ]
  }
];

/* "What I bring" on the home page and Services page */
LC.services = [
  { path: 'art', name: 'Character illustration', img: 'assets/img/cover-portrait.webp', desc: 'Portraits and busts of your character, painted with soft light and clean lines.' },
  { path: 'art', name: 'Character design', img: 'assets/img/cover-sketches.webp', desc: 'Turning a description into a character with a silhouette people remember.' },
  { path: 'art', name: 'Art commissions', img: 'assets/img/hero-portrait.webp', desc: 'Personal pieces of your OC, persona or favourite character, from sketch to full colour.' },
  { path: 'art', name: 'Chibi and stickers', img: 'assets/img/cover-sketch-art.webp', desc: 'Small, expressive versions of your character for emotes, stickers and merch.' },
  { path: 'ba', name: 'Requirements analysis', img: 'assets/img/ba-dashboard.svg', desc: 'Finding out what people actually need and writing it down so it can be built.' },
  { path: 'ba', name: 'Use-case modelling', img: 'assets/img/ba-usecase.svg', desc: 'Who uses the system, what they do with it, and where its edges are.' },
  { path: 'ba', name: 'Process mapping', img: 'assets/img/ba-process.svg', desc: 'As-is and to-be maps that show where time and data get lost.' },
  { path: 'ba', name: 'User stories', img: 'assets/img/ba-usecase.svg', desc: 'Stories with acceptance criteria that developers and testers can agree on.' }
];

/* One process, two outputs */
LC.process = [
  { name: 'Listen', art: 'You tell me about your character, the mood, and where the art will live.', ba: 'I interview stakeholders and watch how the work really happens.' },
  { name: 'Sketch', art: 'Rough poses and compositions while changes are still cheap.', ba: 'Rough process maps and use cases while changes are still cheap.' },
  { name: 'Refine', art: 'Line art, colour and light, with a check-in at each stage.', ba: 'Requirements and acceptance criteria, reviewed with the team.' },
  { name: 'Deliver', art: 'High-resolution files ready to print or post.', ba: 'A signed-off spec the developers can build from.' }
];
