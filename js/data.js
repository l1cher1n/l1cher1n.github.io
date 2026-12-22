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
    slug: 'clinic-booking',
    title: 'Clinic booking system',
    path: 'ba',
    category: 'IT use case',
    year: '2026',
    status: 'Sample case',
    featured: true,
    cover: 'assets/img/ba-usecase.svg',
    summary: 'A use-case model and user stories for online appointment booking at a small clinic.',
    role: 'Business analyst',
    tools: 'Use-case diagram, user stories, MoSCoW',
    format: 'Requirements pack',
    what: 'The clinic took every booking by phone, so the front desk spent mornings on hold instead of with patients. The goal was to let patients book, reschedule and get reminders online without making reception’s day harder.',
    did: [
      'Mapped everyone who touches a booking: patient, receptionist and doctor.',
      'Drew the use-case diagram and agreed the system boundary with the team.',
      'Wrote user stories with acceptance criteria for the booking flow.',
      'Listed the edge cases: double bookings, late cancellations and walk-ins.',
      'Prioritised the backlog with MoSCoW so the first release stayed small.'
    ],
    steps: ['Interview', 'Model', 'Specify', 'Validate'],
    result: 'A first-release scope the developers could estimate in one session.',
    draft: true,
    gallery: [{ src: 'assets/img/ba-usecase.svg', alt: 'Use-case diagram for the booking system', tone: 'paper' }]
  },
  {
    slug: 'onboarding-map',
    title: 'Customer onboarding map',
    path: 'ba',
    category: 'IT use case',
    year: '2026',
    status: 'Sample case',
    featured: true,
    cover: 'assets/img/ba-process.svg',
    summary: 'An as-is process map across customer, sales and operations, with the bottleneck marked for removal.',
    role: 'Business analyst',
    tools: 'BPMN swimlanes, process walkthroughs',
    format: 'As-is and to-be process maps',
    what: 'New customers waited days between signing up and getting an account. Everyone had a theory about why. The map was there to replace theories with the actual steps.',
    did: [
      'Walked through the process with each team to capture the real steps, not the documented ones.',
      'Modelled the as-is process as a BPMN swimlane.',
      'Found a manual re-entry step between sales and operations.',
      'Proposed a to-be flow with one shared intake form.'
    ],
    steps: ['Walkthrough', 'As-is map', 'Find the gap', 'To-be map'],
    result: 'One shared intake form instead of two copies of the same data.',
    draft: true,
    gallery: [{ src: 'assets/img/ba-process.svg', alt: 'Swimlane process map', tone: 'moss' }]
  },
  {
    slug: 'inventory-dashboard',
    title: 'Inventory dashboard',
    path: 'ba',
    category: 'IT use case',
    year: '2026',
    status: 'Sample case',
    featured: false,
    cover: 'assets/img/ba-dashboard.svg',
    summary: 'Requirements and a wireframe for a stock dashboard that warns buyers before shelves run empty.',
    role: 'Business analyst',
    tools: 'Requirements list, low-fidelity wireframe',
    format: 'Requirements and wireframe',
    what: 'Buyers checked three spreadsheets every morning to decide what to reorder. The dashboard needed to answer their questions on one screen.',
    did: [
      'Collected the questions buyers ask every morning.',
      'Turned them into numbered requirements, REQ-01 to REQ-12.',
      'Sketched a low-fidelity wireframe and checked the layout with users.',
      'Defined the data source and refresh rule for every metric.'
    ],
    steps: ['Questions', 'Requirements', 'Wireframe', 'Data rules'],
    result: 'A spec the data team could build without a second round of questions.',
    draft: true,
    gallery: [{ src: 'assets/img/ba-dashboard.svg', alt: 'Dashboard wireframe with a requirement note', tone: 'paper' }]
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
