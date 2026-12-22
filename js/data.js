/* ------------------------------------------------------------------
   Li-Cherin portfolio: all editable content lives in this file.
   Add a project = add one object to LC.projects. Pages update themselves.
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

LC.projects = [
  {
    slug: 'chin-on-hands',
    title: 'Chin on hands',
    path: 'art',
    category: 'Character illustration',
    year: '2026',
    status: 'Finished',
    featured: true,
    cover: 'assets/img/cover-portrait.webp',
    summary: 'A bust portrait of my persona: olive hair, cat ears, an ahoge that never stays down, and one blue eye next to one amber.',
    role: 'Character design, line art, colour, rendering',
    tools: 'Digital painting (tool list coming soon)',
    format: '2000 × 2000 px',
    what: 'This is the face I use online and the portrait that opens this site. She rests her chin on her hands and looks straight back at you. I wanted her to feel curious rather than posed, like she is the one sizing up the viewer.',
    did: [
      'Designed the persona: olive hair, cat ears with tufts, a hair clip and heterochromia (blue and amber eyes).',
      'Sketched the pose and reworked the hands until they read as relaxed instead of stiff.',
      'Inked clean line art with a heavier outer contour so she holds up at small sizes.',
      'Painted soft cel shading and the blue light catching the top of the hair.',
      'Painted the sky and clouds for the framed version on this website.'
    ],
    steps: ['Sketch', 'Line art', 'Flat colour', 'Rendering', 'Background'],
    result: 'Used as the hero of this portfolio and as my profile picture.',
    gallery: [
      { src: 'assets/img/hero-portrait.webp', alt: 'The framed version with a painted blue sky', tone: 'moss' },
      { src: 'assets/img/bust.webp', alt: 'The bust on a transparent background', tone: 'paper' }
    ]
  },
  {
    slug: 'two-paths',
    title: 'Two paths, one character',
    path: 'art',
    category: 'Character design',
    year: '2026',
    status: 'In progress',
    featured: true,
    cover: 'assets/img/cover-sketches.webp',
    summary: 'Full-body sketches of the same persona in two outfits: one for the illustrator, one for the business analyst.',
    role: 'Gesture, pose and costume design',
    tools: 'Digital sketch',
    format: 'Two full-body sketches',
    what: 'Most portfolios pick one identity. Mine has two, so I drew both. On the left she waves with her hair down and a loose ribbon. On the right her hair is up in buns, she holds a pointer and stands like she is about to walk you through a process map.',
    did: [
      'Explored gesture first, keeping both poses readable as silhouettes.',
      'Gave each version its own props: an open hand and ribbon versus a pointer, pencil skirt and heels.',
      'Kept the face, ears and hair shared so both still read as one person.',
      'Clean line art and colour are next.'
    ],
    steps: ['Gesture', 'Silhouette', 'Costume', 'Line art (next)', 'Colour (next)'],
    result: 'The sketches now guide visitors to the two sides of this portfolio.',
    draft: true,
    gallery: [
      { src: 'assets/img/cover-sketches.webp', alt: 'Both sketches side by side', tone: 'paper' }
    ]
  },
  {
    slug: 'commission-samples',
    title: 'Commission samples',
    path: 'art',
    category: 'Art commission',
    year: '2026',
    status: 'Collecting',
    featured: false,
    cover: '',
    summary: 'A selection of commissioned pieces, shared with each client’s permission.',
    draft: true,
    placeholder: true
  },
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
    summary: 'A portal for donating scam messages to one named researcher, and taking that access back at any time.',
    role: 'Requirements analysis, in a team of four',
    tools: 'Next.js, TideCloak, TypeScript',
    format: 'Local prototype with synthetic data, RMIT Hackathon 2026 (22–23 October)',
    problem: 'Researchers need real scam messages, and Vietnamese and mixed Vietnamese–English examples are scarce. A forwarded scam often contains the donor’s bank details, phone number or a friend’s name. In a typical portal, whoever runs the server holds the key, so donors have to trust every administrator.',
    what: 'A consent-based portal. Each donation is one decision: one message, one named researcher, one stated purpose, and the donor can withdraw it.',
    did: [
      'Defined the three roles in the demo: a participant who donates, a researcher who is chosen, and a researcher who is not.',
      'Designed the flow so that a message is encrypted in the donor’s browser and the server stores only the encrypted text.',
      'Added a step where the donor confirms the researcher’s key fingerprint before sharing.',
      'Built a local prototype with TideCloak sign-in and six synthetic messages.',
      'Ran a typical administrator-controlled portal through 10 checks, to show where it fails donors.',
      'Wrote down the known limits, including what withdrawal cannot undo.'
    ],
    steps: ['Problem', 'Trust model', 'Prototype', 'Checks', 'Demo'],
    outcome: [
      'The administrator-controlled portal failed 5 of the 10 checks. For example, one administrator could give themselves access to a message.',
      'Our server refused all five forged or invalid sign-in tokens we tried.',
      'Not tested yet: the full share, read and withdraw flow with signed-in accounts. The demo accounts could not be enrolled before the deadline.'
    ],
    link: { label: 'View the code on GitHub', url: 'https://github.com/dagoathimself/RMT_SGS_ALTERgether_C2' },
    gallery: [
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
