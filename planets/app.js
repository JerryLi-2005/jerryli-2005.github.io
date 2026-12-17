const canvas = document.getElementById('universe');
const ctx = canvas.getContext('2d');
const timeline = document.getElementById('timeline');
const timeName = document.getElementById('timeName');
const timeDescription = document.getElementById('timeDescription');
const sceneLabel = document.getElementById('sceneLabel');
const nearbyLabel = document.getElementById('nearbyLabel');
const detail = document.getElementById('detail');
const detailName = document.getElementById('detailName');
const detailText = document.getElementById('detailText');
const detailOrbit = document.getElementById('detailOrbit');
const dateLabel = document.getElementById('dateLabel');
const clockLabel = document.getElementById('clockLabel');
const noteComposer = document.getElementById('noteComposer');
const noteTarget = document.getElementById('noteTarget');
const noteText = document.getElementById('noteText');
const noteMode = document.getElementById('noteMode');
const chatLog = document.getElementById('chatLog');
const detailMailbox = document.getElementById('detailMailbox');
const noteBack = document.getElementById('noteBack');
const featurePanel = document.getElementById('featurePanel');
const featureBg = document.getElementById('featureBg');
const featureContent = document.getElementById('featureContent');
const featureAction = document.getElementById('featureAction');
const imagePreview = document.getElementById('imagePreview');
const previewImage = document.getElementById('previewImage');
const previewCard = document.getElementById('previewCard');
const previewCardImage = document.getElementById('previewCardImage');
const previewCardText = document.getElementById('previewCardText');
const meetingPanel = document.getElementById('meetingPanel');
const meetingTray = document.getElementById('meetingTray');
const meetingBoard = document.getElementById('meetingBoard');
const meetingSummary = document.getElementById('meetingSummary');
const startMeeting = document.getElementById('startMeeting');

const DPR = Math.min(window.devicePixelRatio || 1, 2);
let fit = 1;
let width = 0;
let height = 0;
let timeTarget = 0.28;
let timeValue = 0.28;
let zoomTarget = 1;
let zoom = 1;
let viewOffset = { x: 0, y: 0 };
let viewOffsetTarget = { x: 0, y: 0 };
let activeScene = 'class';
let pointer = { x: -999, y: -999, down: false };
let dragState = null;
let selectedPlanet = null;
let noteContext = 'planet';
const conversations = new Map();
const inboxMessages = [
  {
    id: 'mail-coco-morning',
    planetId: 'mom',
    from: 'Coco',
    text: 'I watered the little flowers near your door this morning. The rose looked calm under the glass, and the fox kept sitting beside it as if he was guarding your whole tiny world.',
    time: 'morning',
    read: false,
  },
  {
    id: 'mail-jack-plan',
    type: 'plan-card',
    planetId: 'mira',
    from: 'Jack',
    text: 'Plan invitation: Weekend walk at Riverside trail.',
    activity: 'Weekend walk',
    place: 'Riverside trail',
    planTime: 'Sat 4:00 PM',
    message:
      'I found a quiet route with a small bridge. Maybe we can walk there and talk about the planets we have been drawing.',
    time: 'morning',
    read: false,
    confirmed: false,
  },
  {
    id: 'mail-professor-feedback',
    planetId: 'teacher',
    from: 'Professor Lin',
    text: 'Your orbit map is becoming clearer. Try making every relationship do something different: family can protect, friends can exchange memories, partners can build, and strangers can decide whether to stay.',
    time: 'class',
    read: false,
  },
];

function hasUnreadMail() {
  return inboxMessages.some((msg) => !msg.read);
}

const planetSprites = {};
const spritePaths = {
  me: './assets/planets/planet-me.webp',
  family: './assets/planets/planet-family.webp',
  sister: './assets/planets/planet-sister.webp',
  friends: './assets/planets/planet-friend.webp',
  partners: './assets/planets/planet-partner.webp',
  nora: './assets/planets/planet-nora.webp',
  classroom: './assets/planets/planet-classroom.webp',
  teacher: './assets/planets/planet-teacher.webp',
  topic: './assets/planets/planet-topic.webp',
  strangers: './assets/planets/planet-stranger.webp',
  stranger2: './assets/planets/planet-stranger2.webp',
  stranger3: './assets/planets/planet-stranger3.webp',
};

for (const [key, src] of Object.entries(spritePaths)) {
  const img = new Image();
  img.src = src;
  planetSprites[key] = img;
}

const detailImages = {
  me: './assets/planet-detail.webp',
  family: './assets/details/detail-family.webp',
  sister: './assets/details/detail-sister.webp',
  friends: './assets/details/detail-friend.webp',
  partners: './assets/details/detail-partner.webp',
  nora: './assets/details/detail-nora.webp',
  classroom: './assets/details/detail-classroom.webp',
  teacher: './assets/details/detail-teacher.webp',
  topic: './assets/details/detail-topic.webp',
  strangers: './assets/details/detail-stranger.webp',
  stranger2: './assets/details/detail-stranger2.webp',
  stranger3: './assets/details/detail-stranger3.webp',
};

const featureAssets = {
  interest: './assets/features/interest-cards-bg.webp',
  plan: './assets/features/plan-together-bg.webp',
  checkin: './assets/features/daily-checkin-bg.webp',
};

const interestCards = [
  {
    title: 'Hiking Trails',
    body: 'Long routes, quiet views, and small checkpoints saved along the way.',
    image: './assets/features/cards/hiking-trails.webp',
    shared: true,
  },
  {
    title: 'Film Cameras',
    body: 'Imperfect photos, delayed surprises, and ordinary light kept on paper.',
    image: './assets/features/cards/film-cameras.webp',
    shared: true,
  },
  {
    title: 'Indie Games',
    body: 'Tiny worlds with strange rules, soft puzzles, and personal stories.',
    image: './assets/features/cards/indie-games.webp',
    shared: false,
  },
  {
    title: 'Night Markets',
    body: 'Lanterns, snacks, noise, and cities remembered by taste.',
    image: './assets/features/cards/night-markets.webp',
    shared: true,
  },
  {
    title: 'Jazz Playlists',
    body: 'Late-night songs, slow walks, and background music for thinking.',
    image: './assets/features/cards/jazz-playlists.webp',
    shared: false,
  },
];

const planOptions = ['Tea after class', 'Weekend walk', 'Gallery visit', 'Study hour', 'Stargazing night'];
const checkinOptions = [
  "I'm okay",
  'A little tired',
  'Need a call',
  'Thinking of home',
  'Send encouragement',
];
const checkinCards = [
  { title: 'Stay soft today', image: './assets/features/checkin-cards/stay-soft.webp' },
  { title: 'I am safe today', image: './assets/features/checkin-cards/thinking-of-you.webp' },
  { title: 'Warm tea, small steps', image: './assets/features/checkin-cards/small-steps.webp' },
];

function featureTypeForPlanet(p) {
  if (!p) return null;
  if (p.group === 'strangers') return 'interest';
  if (p.group === 'friends') return 'plan';
  if (p.group === 'family') return 'checkin';
  return null;
}

const mailboxSprite = new Image();
mailboxSprite.src = './assets/details/mailbox.webp';
const meteorSprite = new Image();
meteorSprite.src = './assets/details/meteor.webp';
const envelopeSprite = new Image();
envelopeSprite.src = './assets/details/envelope.webp';

const meteorRoutes = [
  { from: [-720, -260], to: [720, 130] },
  { from: [720, -280], to: [-720, 210] },
  { from: [-520, 420], to: [520, -420] },
  { from: [620, 390], to: [-580, -390] },
  { from: [0, -520], to: [620, 340] },
];
const passingMeteor = { id: 'meteor', name: 'Ari', seed: 100, cycle: 9200, size: 74 };

const palettes = {
  me: ['#8fbf85', '#d7c079'],
  family: ['#d96b5a', '#efc08b'],
  friends: ['#e4ba55', '#f6e49a'],
  partners: ['#7faabd', '#c8dde7'],
  strangers: ['#b6a08b', '#e8dcc7'],
  topic: ['#d8b35a', '#f2df9a'],
};

const planets = [
  {
    id: 'me',
    name: 'Me',
    group: 'me',
    radius: 46,
    seed: 2,
    detailType: 'me',
    detail:
      'This is my planet. The rose is the thing I protect, and the fox is my pet companion who follows me around this tiny world.',
    visibility: [1, 1, 1, 1, 1],
  },
  {
    id: 'mom',
    name: "Coco's Planet",
    group: 'family',
    radius: 24,
    seed: 5,
    detailType: 'family',
    spriteType: 'family',
    detail:
      'Coco is my mom. Her planet is warm, steady, and full of small lights, like the window that is always on when I come home.',
    visibility: [1, 0.55, 0, 0.35, 0.9],
  },
  {
    id: 'sister',
    name: "Luna's Planet",
    group: 'family',
    radius: 22,
    seed: 9,
    detailType: 'sister',
    spriteType: 'sister',
    detail:
      'Luna is family too. Her planet has lanterns and a balcony because she likes quiet nights and watching the sky before sleep.',
    visibility: [0.9, 0.45, 0, 0.25, 1],
  },
  {
    id: 'alex',
    name: "Alex's Planet",
    group: 'friends',
    radius: 20,
    seed: 11,
    detailType: 'classroom',
    spriteType: 'classroom',
    detail:
      'Alex is a classmate. His planet carries chalk dust, notebooks, and the feeling of sitting nearby during class.',
    visibility: [0, 1, 0.15, 0, 0],
  },
  {
    id: 'mira',
    name: "Jack's Planet",
    group: 'friends',
    radius: 23,
    seed: 14,
    detailType: 'friends',
    spriteType: 'friends',
    detail:
      'Jack is my close friend. His planet has tea, books, and a telescope because our friendship is made of long talks and shared curiosity.',
    visibility: [0.7, 0.75, 0.25, 0.82, 0.25],
  },
  {
    id: 'leo',
    name: "Leo's Planet",
    group: 'partners',
    radius: 21,
    seed: 17,
    detailType: 'partners',
    spriteType: 'partners',
    detail:
      'Leo is a project partner. His planet is covered with notes, maps, and a bridge because he is always building a way from idea to action.',
    visibility: [0, 0.22, 1, 0.22, 0],
  },
  {
    id: 'nora',
    name: "Nora's Planet",
    group: 'partners',
    radius: 19,
    seed: 21,
    detailType: 'nora',
    spriteType: 'nora',
    detail:
      'Nora is another collaborator. Her planet has a windmill and rolled plans, like a workshop where unfinished ideas keep moving.',
    visibility: [0, 0.12, 1, 0.18, 0],
  },
  {
    id: 'teacher',
    name: "Professor Lin's Planet",
    group: 'partners',
    radius: 26,
    seed: 25,
    detailType: 'teacher',
    spriteType: 'teacher',
    detail:
      'Professor Lin appears during class time. The blackboard and guiding star show how her planet gives direction without taking over the orbit.',
    visibility: [0, 1, 0, 0, 0],
  },
  {
    id: 'topic',
    name: "Today's Topic",
    group: 'topic',
    radius: 30,
    seed: 29,
    detailType: 'topic',
    spriteType: 'topic',
    detail:
      'This is not one person but a shared topic. During a roundtable, it becomes the reason everyone temporarily gathers in one orbit.',
    visibility: [0, 0, 0.2, 1, 0],
  },
  {
    id: 'stranger1',
    name: "Rin's Passing Planet",
    group: 'strangers',
    radius: 15,
    seed: 33,
    detailType: 'strangers',
    spriteType: 'strangers',
    detail:
      'Rin is someone I only passed by. The envelope is still closed because I know the trace, not the whole story.',
    visibility: [0.12, 0.25, 0, 0.55, 0.2],
  },
  {
    id: 'stranger2',
    name: "Kai's Asteroid",
    group: 'strangers',
    radius: 16,
    seed: 37,
    detailType: 'stranger2',
    spriteType: 'stranger2',
    detail:
      'Kai stayed near my orbit for a little longer. The kite and footprints mean this person almost became more than a passing meteor.',
    visibility: [0, 0, 0.1, 1, 0.55],
  },
  {
    id: 'stranger3',
    name: 'Blue Stranger Planet',
    group: 'strangers',
    radius: 14,
    seed: 41,
    detailType: 'stranger3',
    spriteType: 'stranger3',
    detail:
      'This distant planet belongs to someone I have not met yet. The closed door means the story is still private.',
    visibility: [0, 0, 0, 0.75, 0.15],
  },
];

const meetingPlanetIds = planets.filter((planet) => planet.id !== 'topic').map((planet) => planet.id);
const meetingSeatCount = 8;
const meetingSeating = Array.from({ length: meetingSeatCount }, () => null);
const meetingThread = [];

const keyframes = [
  {
    t: 0,
    name: 'morning',
    scene: 'morning',
    desc: 'The universe is quiet; close planets stay in the inner orbit.',
  },
  { t: 0.28, name: 'class', scene: 'class', desc: 'Nearby classmates are attracted into your orbit.' },
  { t: 0.55, name: 'office', scene: 'office', desc: 'Project planets form a collaboration cluster.' },
  {
    t: 0.78,
    name: 'hiking',
    scene: 'roundtable',
    desc: 'A shared path stretches between companions in motion.',
  },
  {
    t: 1,
    name: 'night',
    scene: 'social',
    desc: 'Night leaves only a few traces, letters, and passing meteors.',
  },
];

function mapClockToTimeline(date = new Date()) {
  const hour = date.getHours() + date.getMinutes() / 60;
  const segments = [
    { start: 5.5, end: 10.5, from: 0, to: 0.28 },
    { start: 10.5, end: 15.5, from: 0.28, to: 0.55 },
    { start: 15.5, end: 19, from: 0.55, to: 0.78 },
    { start: 19, end: 23.5, from: 0.78, to: 1 },
  ];
  if (hour < segments[0].start || hour >= segments[segments.length - 1].end) return 1;
  for (const segment of segments) {
    if (hour >= segment.start && hour < segment.end) {
      const local = (hour - segment.start) / (segment.end - segment.start);
      return lerp(segment.from, segment.to, local);
    }
  }
  return 1;
}

const layouts = {
  morning: {
    label: 'Morning Orbit',
    nearby: 'nearby: 6 planets',
    points: {
      me: [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      mom: [
        [-150, -70],
        [-175, -82],
        [-220, -105],
        [-160, -74],
        [-135, -68],
      ],
      sister: [
        [132, -82],
        [150, -96],
        [210, -108],
        [145, -84],
        [122, -66],
      ],
      alex: [
        [-390, 130],
        [-140, 45],
        [-245, 80],
        [-220, -10],
        [-390, 110],
      ],
      mira: [
        [-220, -170],
        [-105, -142],
        [-185, -210],
        [-260, -160],
        [-220, -180],
      ],
      leo: [
        [310, 160],
        [185, 78],
        [105, 78],
        [250, 120],
        [275, 150],
      ],
      nora: [
        [385, -70],
        [260, -20],
        [120, -80],
        [335, -72],
        [370, -55],
      ],
      teacher: [
        [0, -315],
        [0, -220],
        [-20, -270],
        [20, -280],
        [0, -300],
      ],
      topic: [
        [430, -250],
        [320, -190],
        [30, -40],
        [420, -210],
        [450, -230],
      ],
      stranger1: [
        [-560, -230],
        [-420, -260],
        [-510, 190],
        [-480, -170],
        [-560, 230],
      ],
      stranger2: [
        [560, 240],
        [375, 180],
        [410, -220],
        [520, 200],
        [580, -160],
      ],
      stranger3: [
        [-520, 270],
        [-320, 220],
        [-430, 250],
        [-500, 260],
        [-600, 260],
      ],
    },
  },
  class: {
    label: 'Class Orbit',
    nearby: 'nearby: 18 planets',
    points: {
      me: [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      mom: [
        [-160, -84],
        [-180, -92],
        [-210, -110],
        [-160, -78],
        [-145, -76],
      ],
      sister: [
        [148, -92],
        [165, -104],
        [210, -110],
        [156, -90],
        [130, -72],
      ],
      alex: [
        [-330, 110],
        [-135, 40],
        [-240, 70],
        [-210, -12],
        [-360, 95],
      ],
      mira: [
        [-230, -185],
        [-92, -150],
        [-185, -210],
        [-260, -160],
        [-230, -185],
      ],
      leo: [
        [255, 145],
        [165, 65],
        [92, 78],
        [245, 120],
        [270, 150],
      ],
      nora: [
        [345, -40],
        [230, -22],
        [105, -88],
        [330, -70],
        [360, -55],
      ],
      teacher: [
        [0, -280],
        [0, -215],
        [-20, -270],
        [20, -280],
        [0, -300],
      ],
      topic: [
        [390, -210],
        [315, -190],
        [30, -40],
        [420, -210],
        [440, -230],
      ],
      stranger1: [
        [-510, -210],
        [-420, -260],
        [-510, 190],
        [-480, -170],
        [-560, 230],
      ],
      stranger2: [
        [500, 220],
        [375, 180],
        [410, -220],
        [520, 200],
        [580, -160],
      ],
      stranger3: [
        [-460, 250],
        [-320, 220],
        [-430, 250],
        [-500, 260],
        [-600, 260],
      ],
    },
  },
  office: {
    label: 'Office Orbit',
    nearby: 'nearby: 12 planets',
    points: {
      me: [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      mom: [
        [-170, -90],
        [-185, -105],
        [-240, -130],
        [-180, -100],
        [-150, -82],
      ],
      sister: [
        [140, -100],
        [160, -116],
        [240, -135],
        [170, -104],
        [140, -80],
      ],
      alex: [
        [-300, 120],
        [-240, 90],
        [-165, -15],
        [-280, 95],
        [-340, 150],
      ],
      mira: [
        [-230, -190],
        [-200, -210],
        [-155, 120],
        [-230, -195],
        [-260, -220],
      ],
      leo: [
        [260, 150],
        [190, 85],
        [118, 18],
        [195, 55],
        [250, 105],
      ],
      nora: [
        [350, -38],
        [260, -25],
        [140, -68],
        [225, -45],
        [315, -76],
      ],
      teacher: [
        [0, -275],
        [-60, -240],
        [10, -210],
        [-80, -250],
        [0, -290],
      ],
      topic: [
        [420, -200],
        [340, -160],
        [210, 38],
        [370, -130],
        [450, -210],
      ],
      stranger1: [
        [-520, -210],
        [-460, -240],
        [-450, 180],
        [-520, -180],
        [-540, 230],
      ],
      stranger2: [
        [520, 225],
        [430, 220],
        [360, -210],
        [490, 170],
        [580, -170],
      ],
      stranger3: [
        [-470, 260],
        [-420, 260],
        [-380, 260],
        [-460, 220],
        [-580, 270],
      ],
    },
  },
  roundtable: {
    label: 'Roundtable Orbit',
    nearby: 'participants: 9 planets',
    points: {
      me: [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      mom: [
        [-210, -12],
        [-225, -18],
        [-235, -10],
        [-220, -8],
        [-215, -15],
      ],
      sister: [
        [0, -160],
        [0, -175],
        [0, -185],
        [0, -170],
        [0, -160],
      ],
      alex: [
        [205, -12],
        [225, -18],
        [245, -10],
        [215, -8],
        [205, -12],
      ],
      mira: [
        [108, 142],
        [122, 150],
        [140, 160],
        [112, 145],
        [108, 142],
      ],
      leo: [
        [-105, 142],
        [-125, 150],
        [-145, 160],
        [-115, 145],
        [-105, 142],
      ],
      nora: [
        [-305, 125],
        [-300, 110],
        [-300, 100],
        [-305, 125],
        [-310, 135],
      ],
      teacher: [
        [305, 125],
        [300, 110],
        [300, 100],
        [305, 125],
        [310, 135],
      ],
      topic: [
        [170, -135],
        [150, -125],
        [145, -118],
        [160, -132],
        [180, -140],
      ],
      stranger1: [
        [-500, -200],
        [-470, -220],
        [-460, -240],
        [-520, -190],
        [-560, 220],
      ],
      stranger2: [
        [500, -200],
        [470, -220],
        [460, -240],
        [520, -190],
        [560, 220],
      ],
      stranger3: [
        [0, 310],
        [0, 330],
        [0, 350],
        [0, 320],
        [0, 310],
      ],
    },
  },
  social: {
    label: 'Social Meteor Shower',
    nearby: 'passing: 34 traces',
    points: {
      me: [
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      mom: [
        [-155, -75],
        [-190, -100],
        [-240, -130],
        [-150, -70],
        [-130, -60],
      ],
      sister: [
        [145, -85],
        [180, -105],
        [245, -130],
        [150, -78],
        [130, -60],
      ],
      alex: [
        [-260, 110],
        [-185, 65],
        [-290, 70],
        [-150, 28],
        [-360, 120],
      ],
      mira: [
        [-220, -185],
        [-180, -155],
        [-240, -200],
        [-110, -135],
        [-260, -190],
      ],
      leo: [
        [240, 150],
        [175, 86],
        [180, 95],
        [110, 120],
        [265, 150],
      ],
      nora: [
        [320, -35],
        [240, -28],
        [240, -65],
        [165, -42],
        [340, -60],
      ],
      teacher: [
        [0, -275],
        [-40, -250],
        [-20, -290],
        [30, -260],
        [0, -300],
      ],
      topic: [
        [410, -205],
        [360, -185],
        [330, -180],
        [330, -170],
        [440, -230],
      ],
      stranger1: [
        [-600, -260],
        [-440, -255],
        [-560, 190],
        [-230, -170],
        [560, 230],
      ],
      stranger2: [
        [610, 245],
        [390, 195],
        [500, -220],
        [210, 168],
        [-580, -170],
      ],
      stranger3: [
        [-520, 270],
        [-300, 220],
        [-460, 250],
        [260, -210],
        [600, 270],
      ],
    },
  },
};

function resize() {
  const rect = canvas.getBoundingClientRect();
  width = rect.width;
  height = rect.height;
  fit = width < height ? Math.min(width / 720, height / 910) : Math.min(width / 1210, height / 680);
  canvas.width = Math.round(width * DPR);
  canvas.height = Math.round(height * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function timelineFrame(t) {
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i].t;
    const b = keyframes[i + 1].t;
    if (t <= b || i === keyframes.length - 2) {
      const raw = (Math.max(a, Math.min(b, t)) - a) / (b - a);
      return { i, local: smoothstep(raw) };
    }
  }
  return { i: keyframes.length - 2, local: 1 };
}

function planetPosition(planet, t, now) {
  const { i, local } = timelineFrame(t);
  const fromScene = keyframes[i].scene;
  const toScene = keyframes[i + 1].scene;
  const a = layouts[fromScene].points[planet.id][i];
  const b = layouts[toScene].points[planet.id][i + 1];
  let x = lerp(a[0], b[0], local);
  let y = lerp(a[1], b[1], local);
  if (planet.id === 'me') {
    x = 0;
    y = 0;
  }
  const wobble = 5 + planet.radius * 0.08;
  x += Math.sin(now * 0.0012 + planet.seed) * wobble;
  y += Math.cos(now * 0.001 + planet.seed * 1.8) * wobble * 0.72;
  return width < height ? { x: x * 0.76, y: y * 1.24 } : { x, y };
}

function planetVisibility(planet, t) {
  const { i, local } = timelineFrame(t);
  const a = planet.visibility[i] ?? 1;
  const b = planet.visibility[i + 1] ?? a;
  return lerp(a, b, local);
}

function drawPaperLine(points, alpha = 0.48) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(80, 64, 43, 0.48)';
  ctx.lineWidth = 1.25;
  ctx.setLineDash([8, 12]);
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.quadraticCurveTo((points[i - 1].x + p.x) / 2, (points[i - 1].y + p.y) / 2, p.x, p.y);
  });
  ctx.stroke();
  ctx.restore();
}

function drawOrbit(cx, cy, rx, ry, rotation, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(79, 63, 43, ${alpha})`;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([9, 12]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function getPlanetSpriteKey(p) {
  return (
    p.spriteType ||
    (p.id === 'me'
      ? 'me'
      : p.group === 'topic'
        ? 'topic'
        : p.group === 'strangers'
          ? 'strangers'
          : p.detailType === 'classroom'
            ? 'classroom'
            : p.group)
  );
}

function drawPlanet(p, x, y, now, hover, alpha = 1) {
  const r = p.radius * (hover ? 1.12 : 1);
  const [c1, c2] = palettes[p.group];
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(now * 0.00045 + p.seed) * 0.08);

  const spriteKey = getPlanetSpriteKey(p);
  const sprite = planetSprites[spriteKey];

  if (sprite && sprite.complete && sprite.naturalWidth) {
    ctx.globalAlpha = alpha * (p.group === 'strangers' ? 0.86 : 1);
    const size = r * (p.id === 'me' ? 3.65 : p.group === 'strangers' ? 3.95 : 3.55);
    ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
  } else {
    ctx.globalAlpha = alpha * (p.group === 'strangers' ? 0.82 : 1);
    const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.45, r * 0.15, 0, 0, r);
    grad.addColorStop(0, c2);
    grad.addColorStop(0.7, c1);
    grad.addColorStop(1, '#8a7354');
    ctx.fillStyle = grad;
    ctx.strokeStyle = 'rgba(61, 51, 40, 0.74)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const hasEnvelope =
    p.id === 'me'
      ? hasUnreadMail()
      : conversations.has(p.id) && conversations.get(p.id).some((msg) => msg.side !== 'system');
  if (hasEnvelope) {
    const iconSize = Math.max(18, r * 0.68);
    if (envelopeSprite.complete && envelopeSprite.naturalWidth) {
      ctx.drawImage(envelopeSprite, r * 0.52, -r * 0.88, iconSize, iconSize);
    } else {
      ctx.fillStyle = 'rgba(249, 229, 151, 0.95)';
      ctx.strokeStyle = 'rgba(61, 51, 40, 0.62)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(r * 0.55, -r * 0.7, 14, 11, 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.56, -r * 0.69);
      ctx.lineTo(r * 0.78, -r * 0.55);
      ctx.lineTo(r * 0.98, -r * 0.69);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function mailboxPosition() {
  const pos = planetPosition(planets[0], timeValue, performance.now());
  return { x: pos.x + 58, y: pos.y - 54, size: 48 };
}

function drawMailbox() {
  const m = mailboxPosition();
  ctx.save();
  ctx.translate(m.x, m.y);
  const hover = hitMailbox();
  const scale = hover ? 1.12 : 1;
  ctx.scale(scale, scale);
  if (mailboxSprite.complete && mailboxSprite.naturalWidth) {
    ctx.drawImage(mailboxSprite, -m.size / 2, -m.size / 2, m.size, m.size);
  } else {
    ctx.fillStyle = 'rgba(242, 221, 151, 0.9)';
    ctx.fillRect(-14, -10, 28, 20);
  }
  if (inboxMessages.length) {
    ctx.fillStyle = '#c94e42';
    ctx.beginPath();
    ctx.arc(m.size * 0.28, -m.size * 0.25, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRose(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(61, 51, 40, 0.72)';
  ctx.lineWidth = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.24)';
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.8, Math.PI, 0);
  ctx.lineTo(s * 0.8, s * 0.9);
  ctx.lineTo(-s * 0.8, s * 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#5d7545';
  ctx.beginPath();
  ctx.moveTo(0, s * 0.75);
  ctx.lineTo(0, s * 0.15);
  ctx.stroke();
  ctx.fillStyle = '#c94e42';
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFox(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#b8793f';
  ctx.strokeStyle = 'rgba(61, 51, 40, 0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.8, s * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(s * 0.68, -s * 0.2);
  ctx.lineTo(s * 1.18, -s * 0.55);
  ctx.lineTo(s * 0.95, s * 0.08);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawTinyObject(x, y, s, seed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(61, 51, 40, 0.6)';
  ctx.lineWidth = 1;
  ctx.fillStyle = seed % 2 ? '#f5e4a4' : '#fff2ca';
  ctx.fillRect(-s * 0.35, -s * 0.2, s * 0.7, s * 0.42);
  ctx.strokeRect(-s * 0.35, -s * 0.2, s * 0.7, s * 0.42);
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.2);
  ctx.lineTo(0, s * 0.22);
  ctx.stroke();
  ctx.restore();
}

function drawTinyStar(x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(61, 51, 40, 0.6)';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.42;
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMeteor(x, y, now, seed) {
  const angle = Math.sin(now * 0.00035 + seed) * 0.4 - 0.25;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(-90, 0, 20, 0);
  grad.addColorStop(0, 'rgba(214, 171, 68, 0)');
  grad.addColorStop(1, 'rgba(214, 171, 68, 0.78)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-95, 0);
  ctx.quadraticCurveTo(-45, -15, 0, 0);
  ctx.stroke();
  ctx.fillStyle = '#d6ab44';
  ctx.beginPath();
  ctx.arc(8, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function passingMeteorPosition(now) {
  const cycleIndex = Math.floor(now / passingMeteor.cycle);
  const route = meteorRoutes[cycleIndex % meteorRoutes.length];
  const progress = (now % passingMeteor.cycle) / passingMeteor.cycle;
  const eased = smoothstep(progress);
  const x = lerp(route.from[0], route.to[0], eased);
  const y =
    lerp(route.from[1], route.to[1], eased) + Math.sin(progress * Math.PI * 2 + passingMeteor.seed) * 24;
  const alpha = Math.sin(progress * Math.PI);
  const angle = Math.atan2(route.to[1] - route.from[1], route.to[0] - route.from[0]);
  return { x, y, alpha: Math.max(0, alpha), angle };
}

function drawPassingMeteors(now) {
  const pos = passingMeteorPosition(now);
  if (pos.alpha <= 0.08) return;
  ctx.save();
  ctx.globalAlpha = Math.min(0.92, pos.alpha);
  ctx.translate(pos.x, pos.y);
  ctx.rotate(pos.angle || -0.42);
  if (meteorSprite.complete && meteorSprite.naturalWidth) {
    ctx.drawImage(
      meteorSprite,
      -passingMeteor.size / 2,
      -passingMeteor.size / 2,
      passingMeteor.size,
      passingMeteor.size,
    );
  } else {
    drawMeteor(0, 0, now, passingMeteor.seed);
  }
  ctx.restore();
}

function peak(t, center, radius) {
  return Math.max(0, 1 - Math.abs(t - center) / radius);
}

function drawProjectCluster(ids, positions, label, alpha) {
  if (alpha <= 0.03) return;
  const pts = ids.map((id) => positions.get(id)).filter(Boolean);
  if (pts.length < 2) return;
  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const minY = Math.min(...pts.map((p) => p.y));
  const maxY = Math.max(...pts.map((p) => p.y));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const rx = Math.max(110, (maxX - minX) / 2 + 80);
  const ry = Math.max(82, (maxY - minY) / 2 + 62);
  ctx.save();
  ctx.globalAlpha = alpha * 0.86;
  ctx.strokeStyle = 'rgba(86, 91, 54, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, -0.06, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(61, 51, 40, 0.72)';
  ctx.font = '18px Georgia, serif';
  ctx.fillText(document.documentElement.lang === 'zh-CN' ? '项目小组' : label, cx - rx * 0.48, cy - ry - 12);
  ctx.restore();
}

function currentCopy(t) {
  let nearest = keyframes[0];
  let best = 999;
  for (const k of keyframes) {
    const d = Math.abs(k.t - t);
    if (d < best) {
      best = d;
      nearest = k;
    }
  }
  return nearest;
}

function updateLabels() {
  const copy = currentCopy(timeTarget);
  activeScene = copy.scene;
  const layout = layouts[activeScene];
  const sceneTitle = {
    hiking: 'Hiking Orbit',
    night: 'Night Orbit',
  };
  sceneLabel.textContent = sceneTitle[copy.name] || layout.label;
  nearbyLabel.textContent = layout.nearby;
  timeName.textContent = copy.name;
  timeDescription.textContent = copy.desc;
}

function updateDateTime() {
  const now = new Date();
  dateLabel.textContent = now.toLocaleDateString(document.documentElement.lang, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  clockLabel.textContent = now.toLocaleTimeString(document.documentElement.lang, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

let frame;
function render(now) {
  timeValue = lerp(timeValue, timeTarget, 0.075);
  zoom = lerp(zoom, zoomTarget, 0.07);
  viewOffset.x = lerp(viewOffset.x, viewOffsetTarget.x, 0.16);
  viewOffset.y = lerp(viewOffset.y, viewOffsetTarget.y, 0.16);
  const cx = width / 2;
  const cy = height / 2 + height * 0.025;
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(cx + viewOffset.x, cy + viewOffset.y);
  ctx.scale(zoom * fit, zoom * fit);

  drawOrbit(0, 0, 190, 112, -0.07, 0.36);
  drawOrbit(0, 0, 320, 196, 0.08, 0.27);
  drawOrbit(0, 0, 470, 285, -0.04, 0.2);
  drawOrbit(0, 0, 610, 370, 0.1, 0.14);
  drawPassingMeteors(now);

  const positions = new Map();
  for (const p of planets) {
    const pos = planetPosition(p, timeValue, now);
    positions.set(p.id, pos);
  }

  drawProjectCluster(['alex', 'teacher', 'mira'], positions, 'project team', peak(timeValue, 0.28, 0.18));
  drawProjectCluster(['leo', 'nora', 'topic'], positions, 'project team', peak(timeValue, 0.55, 0.18));

  const me = positions.get('me');
  const topic = positions.get('topic');
  for (const p of planets) {
    if (planetVisibility(p, timeValue) < 0.08) continue;
    if (p.id === 'me' || p.group === 'strangers') continue;
    const pos = positions.get(p.id);
    const target = me;
    drawPaperLine(
      [
        { x: target.x, y: target.y },
        { x: pos.x, y: pos.y },
      ],
      p.group === 'family' ? 0.28 : 0.18,
    );
  }

  const hover = hitPlanet();
  for (const p of planets) {
    const visible = planetVisibility(p, timeValue);
    if (visible < 0.14) continue;
    const pos = positions.get(p.id);
    if (p.group === 'strangers' && (p.id === 'stranger1' || activeScene === 'social')) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, visible);
      drawMeteor(pos.x, pos.y, now, p.seed);
      ctx.restore();
    }
  }

  const sorted = [...planets].sort((a, b) => a.radius - b.radius);
  for (const p of sorted) {
    const visible = planetVisibility(p, timeValue);
    if (visible < 0.08) continue;
    const pos = positions.get(p.id);
    ctx.save();
    ctx.globalAlpha = Math.min(1, visible);
    const appearScale = 0.72 + Math.min(1, visible) * 0.28;
    ctx.translate(pos.x, pos.y);
    ctx.scale(appearScale, appearScale);
    ctx.translate(-pos.x, -pos.y);
    drawPlanet(p, pos.x, pos.y, now, hover && hover.id === p.id, Math.min(1, visible));
    ctx.restore();
  }
  ctx.restore();
  frame = requestAnimationFrame(render);
}

function hitPlanet() {
  const cx = width / 2;
  const cy = height / 2 + height * 0.025;
  const x = (pointer.x - cx - viewOffset.x) / (zoom * fit);
  const y = (pointer.y - cy - viewOffset.y) / (zoom * fit);
  for (let i = planets.length - 1; i >= 0; i--) {
    const p = planets[i];
    if (planetVisibility(p, timeValue) < 0.18) continue;
    const pos = planetPosition(p, timeValue, performance.now());
    const d = Math.hypot(x - pos.x, y - pos.y);
    if (d < Math.max(p.radius + 12, 19 / (fit * zoom))) return p;
  }
  return null;
}

function hitMailbox() {
  const cx = width / 2;
  const cy = height / 2 + height * 0.025;
  const x = (pointer.x - cx - viewOffset.x) / (zoom * fit);
  const y = (pointer.y - cy - viewOffset.y) / (zoom * fit);
  const m = mailboxPosition();
  return Math.abs(x - m.x) < m.size * 0.56 && Math.abs(y - m.y) < m.size * 0.5;
}

function hitPassingMeteor() {
  const cx = width / 2;
  const cy = height / 2 + height * 0.025;
  const x = (pointer.x - cx - viewOffset.x) / (zoom * fit);
  const y = (pointer.y - cy - viewOffset.y) / (zoom * fit);
  const now = performance.now();
  const pos = passingMeteorPosition(now);
  if (pos.alpha < 0.18) return null;
  return Math.hypot(x - pos.x, y - pos.y) < passingMeteor.size * 0.52 ? passingMeteor : null;
}

function openPlanet(p) {
  selectedPlanet = p;
  const detailImg = detail.querySelector('.detail-card img');
  const detailSrc = detailImages[p.detailType] || detailImages[p.group] || detailImages.me;
  detailImg.src = detailSrc;
  detailMailbox.classList.add('is-hidden');
  detailName.textContent = p.name;
  const thread = conversations.get(p.id);
  const traceCount = thread ? thread.filter((msg) => msg.side !== 'system').length : 0;
  detailText.textContent = traceCount
    ? `${p.detail} There are ${traceCount} note traces in this orbit.`
    : p.detail;
  detailOrbit.textContent = p.group === 'strangers' ? 'passing trace' : `${p.group} orbit`;
  const leaveNoteButton = document.getElementById('leaveNote');
  leaveNoteButton.textContent =
    p.id === 'me' ? 'Check mailbox' : p.id === 'topic' ? 'Build Meeting' : 'Leave a note';
  leaveNoteButton.classList.toggle('has-unread', p.id === 'me' && hasUnreadMail());
  const featureType = featureTypeForPlanet(p);
  const featureLabels = {
    interest: 'Explore interests',
    plan: 'Plan together',
    checkin: 'Daily check-in',
  };
  featureAction.textContent = featureLabels[featureType] || '';
  featureAction.classList.toggle('is-hidden', !featureType);
  detail.classList.add('is-open');
  detail.setAttribute('aria-hidden', 'false');
}

function openMeteor(meteor) {
  selectedPlanet = {
    id: meteor.id,
    name: `${meteor.name}'s Meteor`,
    group: 'strangers',
    detailType: 'strangers',
    detail: `${meteor.name} is a passing stranger. This meteor is only a momentary trace in the background, not yet a full planet.`,
  };
  const detailImg = detail.querySelector('.detail-card img');
  detailImg.src = detailImages.strangers;
  detailMailbox.classList.add('is-hidden');
  detailName.textContent = selectedPlanet.name;
  detailText.textContent = selectedPlanet.detail;
  detailOrbit.textContent = 'passing meteor';
  const leaveNoteButton = document.getElementById('leaveNote');
  leaveNoteButton.textContent = 'Leave a note';
  leaveNoteButton.classList.remove('has-unread');
  featureAction.textContent = 'Explore interests';
  featureAction.classList.remove('is-hidden');
  detail.classList.add('is-open');
  detail.setAttribute('aria-hidden', 'false');
}

function closePlanet() {
  detail.classList.remove('is-open');
  detail.setAttribute('aria-hidden', 'true');
}

function openNote() {
  if (!selectedPlanet) return;
  noteContext = 'planet';
  noteBack.classList.add('is-hidden');
  noteMode.textContent = 'planet mail';
  noteTarget.textContent = `To ${selectedPlanet.name}`;
  noteText.value = '';
  renderChat();
  noteComposer.classList.add('is-open');
  noteComposer.setAttribute('aria-hidden', 'false');
}

function closeNote() {
  noteComposer.classList.remove('is-open');
  noteComposer.setAttribute('aria-hidden', 'true');
}

function getConversation(id) {
  if (!conversations.has(id)) conversations.set(id, []);
  return conversations.get(id);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderChat() {
  chatLog.innerHTML = '';
  if (noteContext === 'meeting') {
    noteComposer.classList.remove('mailbox-list');
    if (!meetingThread.length) return;
    meetingThread.forEach((msg) => {
      const bubble = document.createElement('div');
      bubble.className = `bubble ${msg.side}`;
      bubble.innerHTML =
        msg.side === 'system' ? msg.text : `<span class="meta">${msg.meta}</span>${escapeHtml(msg.text)}`;
      chatLog.appendChild(bubble);
    });
    chatLog.scrollTop = chatLog.scrollHeight;
    return;
  }
  if (noteContext === 'mailbox') {
    noteComposer.classList.add('mailbox-list');
    if (!inboxMessages.length) {
      const empty = document.createElement('div');
      empty.className = 'bubble planet';
      empty.innerHTML = `<span class="meta">empty mailbox</span>No letters yet.`;
      chatLog.appendChild(empty);
      return;
    }
    inboxMessages.forEach((msg) => {
      const item = document.createElement('button');
      item.className = `mail-item${msg.read ? '' : ' is-unread'}`;
      item.innerHTML = `<strong>${msg.from}</strong><span>${msg.time}</span><p>${escapeHtml(msg.text)}</p>`;
      item.addEventListener('click', () => openConversationFromMail(msg.id));
      chatLog.appendChild(item);
    });
    return;
  }

  noteComposer.classList.remove('mailbox-list');
  const messages = getConversation(selectedPlanet.id);
  if (!messages.length) {
    return;
  }
  for (const msg of messages) {
    const bubble = document.createElement('div');
    bubble.className = `bubble ${msg.side}`;
    if (msg.type === 'plan-card') {
      bubble.classList.add('plan-bubble');
      bubble.innerHTML = `
        <span class="meta">${msg.meta}</span>
        <article class="plan-invite-card">
          <div class="plan-invite-copy">
            <strong>Plan Together</strong>
            <span>${escapeHtml(msg.activity)}</span>
            <dl>
              <div><dt>Time</dt><dd>${escapeHtml(msg.time)}</dd></div>
              <div><dt>Place</dt><dd>${escapeHtml(msg.place)}</dd></div>
            </dl>
          </div>
          <button type="button" class="${msg.side === 'planet' ? (msg.confirmed ? 'is-confirmed' : 'can-confirm') : 'is-waiting'}">${msg.side === 'planet' ? (msg.confirmed ? 'Confirmed' : 'Confirm') : 'Waiting'}</button>
        </article>
      `;
      const confirmButton = bubble.querySelector('.plan-invite-card button');
      if (msg.side === 'planet' && !msg.confirmed) {
        confirmButton.addEventListener('click', () => {
          msg.confirmed = true;
          if (msg.inboxId) {
            const source = inboxMessages.find((mail) => mail.id === msg.inboxId);
            if (source) source.confirmed = true;
          }
          renderChat();
        });
      }
    } else if (msg.type === 'greeting-card') {
      bubble.classList.add('greeting-bubble');
      bubble.innerHTML = `
        <span class="meta">${msg.meta}</span>
        <article class="plan-invite-card greeting-invite-card">
          <div class="plan-invite-copy">
            <strong>Daily Check-in</strong>
            <span>A greeting card for you</span>
          </div>
          <button type="button">Receive</button>
        </article>
      `;
      bubble.querySelector('.greeting-invite-card button').addEventListener('click', () => {
        openImagePreview(msg.image, msg.title, msg.customText || '');
      });
    } else {
      bubble.innerHTML =
        msg.side === 'system' ? msg.text : `<span class="meta">${msg.meta}</span>${escapeHtml(msg.text)}`;
    }
    chatLog.appendChild(bubble);
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}

function openConversationFromMail(messageId) {
  const inboxMessage = inboxMessages.find((msg) => msg.id === messageId);
  const planet = planets.find((p) => p.id === inboxMessage?.planetId) || planets[0];
  if (inboxMessage) inboxMessage.read = true;
  selectedPlanet = planet;
  noteContext = 'planet';
  noteBack.classList.remove('is-hidden');
  noteMode.textContent = 'planet mail';
  noteTarget.textContent = `With ${planet.name}`;
  const thread = getConversation(planet.id);
  if (inboxMessage && !thread.some((msg) => msg.inboxId === inboxMessage.id)) {
    if (inboxMessage.type === 'plan-card') {
      thread.push({
        inboxId: inboxMessage.id,
        side: 'planet',
        type: 'plan-card',
        meta: `${inboxMessage.from} · ${inboxMessage.time}`,
        activity: inboxMessage.activity,
        time: inboxMessage.planTime,
        place: inboxMessage.place,
        confirmed: inboxMessage.confirmed,
      });
      if (inboxMessage.message) {
        thread.push({
          inboxId: `${inboxMessage.id}-message`,
          side: 'planet',
          meta: `${inboxMessage.from} · ${inboxMessage.time}`,
          text: inboxMessage.message,
        });
      }
    } else {
      thread.push({
        inboxId: inboxMessage.id,
        side: 'planet',
        meta: `${inboxMessage.from} · ${inboxMessage.time}`,
        text: inboxMessage.text,
      });
    }
  }
  renderChat();
}

function sendNote() {
  if (!selectedPlanet && noteContext !== 'mailbox' && noteContext !== 'meeting') return;
  const value = noteText.value.trim();
  if (!value) return;
  const replyingFromMailbox = !noteBack.classList.contains('is-hidden');
  if (noteContext === 'meeting') {
    meetingThread.push({ side: 'me', meta: `me · ${currentCopy(timeTarget).name}`, text: value });
  } else if (noteContext === 'mailbox') {
    return;
  } else {
    const thread = getConversation(selectedPlanet.id);
    thread.push({ side: 'me', meta: `me · ${currentCopy(timeTarget).name}`, text: value });
  }
  noteText.value = '';
  renderChat();
  if (selectedPlanet && noteContext !== 'meeting' && !replyingFromMailbox) openPlanet(selectedPlanet);
}

function openMailbox() {
  selectedPlanet = planets[0];
  noteContext = 'mailbox';
  noteBack.classList.add('is-hidden');
  noteMode.textContent = 'my mailbox';
  noteTarget.textContent = 'My Planet Mailbox';
  noteText.value = '';
  renderChat();
  noteComposer.classList.add('is-open');
  noteComposer.setAttribute('aria-hidden', 'false');
}

function openFeature() {
  const type = featureTypeForPlanet(selectedPlanet);
  if (!type) return;
  featureBg.src = featureAssets[type];
  if (type === 'interest') renderInterestFeature();
  if (type === 'plan') renderPlanFeature();
  if (type === 'checkin') renderCheckinFeature();
  featurePanel.classList.add('is-open');
  featurePanel.setAttribute('aria-hidden', 'false');
}

function closeFeature() {
  featurePanel.classList.remove('is-open');
  featurePanel.setAttribute('aria-hidden', 'true');
}

function meetingPlanetMarkup(planet, seated = false) {
  const sprite = spritePaths[getPlanetSpriteKey(planet)] || spritePaths[planet.group] || spritePaths.friends;
  const shortName = planet.name
    .replace("'s Planet", '')
    .replace("'s Asteroid", '')
    .replace('Passing Planet', '')
    .trim();
  return `
    <div class="meeting-planet${seated ? ' is-seated' : ''}" draggable="true" data-planet-id="${planet.id}">
      <img src="${sprite}" alt="" />
      <span>${escapeHtml(shortName)}</span>
    </div>
  `;
}

function isPlanetSeated(id) {
  return meetingSeating.includes(id);
}

function meetingCount() {
  return meetingSeating.filter(Boolean).length;
}

function syncMeetingSeats() {
  const currentSeats = meetingBoard.querySelectorAll('.meeting-seat').length;
  if (currentSeats === meetingSeatCount) return;
  meetingBoard.querySelectorAll('.meeting-seat').forEach((seat) => seat.remove());
  Array.from({ length: meetingSeatCount }).forEach((_, index) => {
    const seat = document.createElement('div');
    seat.className = 'meeting-seat';
    seat.dataset.seat = String(index);
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / meetingSeatCount;
    const radius = 44;
    seat.style.left = `${50 + Math.cos(angle) * radius}%`;
    seat.style.top = `${50 + Math.sin(angle) * radius}%`;
    seat.addEventListener('dragover', (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    });
    seat.addEventListener('drop', (event) => {
      event.preventDefault();
      const planetId = event.dataTransfer.getData('text/plain');
      assignPlanetToSeat(planetId, index);
    });
    meetingBoard.insertBefore(seat, startMeeting);
  });
}

function renderMeetingTray() {
  meetingTray.innerHTML = '';
  meetingPlanetIds
    .map((id) => planets.find((planet) => planet.id === id))
    .filter(Boolean)
    .filter((planet) => !isPlanetSeated(planet.id))
    .forEach((planet) => {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = meetingPlanetMarkup(planet);
      const item = wrapper.firstElementChild;
      item.tabIndex = 0;
      item.setAttribute('role', 'button');
      item.onclick = () => assignPlanetToSeat(planet.id);
      item.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      };
      item.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', planet.id);
        event.dataTransfer.effectAllowed = 'move';
      });
      meetingTray.appendChild(item);
    });
}

function renderMeetingSeats() {
  syncMeetingSeats();
  meetingBoard.querySelectorAll('.meeting-seat').forEach((seat, index) => {
    const planet = planets.find((item) => item.id === meetingSeating[index]);
    seat.classList.toggle('is-filled', Boolean(planet));
    seat.innerHTML = planet ? meetingPlanetMarkup(planet, true) : '';
  });
  const count = meetingCount();
  meetingSummary.textContent = count
    ? `${count} planet${count > 1 ? 's' : ''} joined this meeting orbit.`
    : 'Choose a planet to begin.';
}

function assignPlanetToSeat(id, seatIndex = meetingSeating.findIndex((seat) => !seat)) {
  if (!meetingPlanetIds.includes(id) || seatIndex < 0 || seatIndex >= meetingSeatCount) return;
  const previousSeat = meetingSeating.indexOf(id);
  if (previousSeat === seatIndex) return;
  const displacedPlanet = meetingSeating[seatIndex];
  if (previousSeat >= 0) {
    meetingSeating[previousSeat] = displacedPlanet || null;
  } else if (displacedPlanet) {
    return;
  }
  meetingSeating[seatIndex] = id;
  renderMeetingTray();
  renderMeetingSeats();
}

function openMeeting() {
  meetingSeating.fill(null);
  syncMeetingSeats();
  renderMeetingTray();
  renderMeetingSeats();
  closePlanet();
  meetingPanel.classList.add('is-open');
  meetingPanel.setAttribute('aria-hidden', 'false');
}

function closeMeeting() {
  meetingPanel.classList.remove('is-open');
  meetingPanel.setAttribute('aria-hidden', 'true');
}

function openMeetingChat() {
  const participants = meetingSeating.map((id) => planets.find((planet) => planet.id === id)).filter(Boolean);
  const names = participants.map((planet) =>
    planet.name.replace("'s Planet", '').replace("'s Asteroid", '').replace('Passing Planet', '').trim(),
  );
  meetingThread.length = 0;
  meetingThread.push({
    side: 'system',
    text: names.length
      ? `Roundtable started with ${escapeHtml(names.join(', '))}.`
      : 'Roundtable started. Invite planets when they arrive.',
  });
  selectedPlanet = null;
  noteContext = 'meeting';
  noteBack.classList.add('is-hidden');
  noteMode.textContent = 'group orbit';
  noteTarget.textContent = 'Roundtable Meeting';
  noteText.value = '';
  closeMeeting();
  renderChat();
  noteComposer.classList.add('is-open');
  noteComposer.setAttribute('aria-hidden', 'false');
}

function openImagePreview(src, alt = 'Greeting card', customText = '') {
  if (customText) {
    previewImage.classList.add('is-hidden');
    previewCard.classList.remove('is-hidden');
    previewCard.setAttribute('aria-hidden', 'false');
    previewCardImage.src = src;
    previewCardImage.alt = alt;
    previewCardText.innerHTML = wrapText(customText, 18)
      .map((line) => `<span>${escapeHtml(line)}</span>`)
      .join('');
  } else {
    previewCard.classList.add('is-hidden');
    previewCard.setAttribute('aria-hidden', 'true');
    previewCardImage.src = '';
    previewCardText.innerHTML = '';
    previewImage.classList.remove('is-hidden');
    previewImage.src = src;
    previewImage.alt = alt;
  }
  imagePreview.classList.add('is-open');
  imagePreview.setAttribute('aria-hidden', 'false');
}

function closeImagePreview() {
  imagePreview.classList.remove('is-open');
  imagePreview.setAttribute('aria-hidden', 'true');
  previewImage.src = '';
  previewCardImage.src = '';
  previewCardText.innerHTML = '';
}

function wrapText(text, maxChars = 18) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 5);
}

function renderInterestFeature(index = 0, liked = [], disliked = []) {
  featureContent.classList.add('is-interest-mode');
  if (index >= interestCards.length) {
    const common = liked.filter((card) => card.shared);
    const curious = liked.filter((card) => !card.shared);
    const score = Math.round(((common.length + curious.length * 0.35) / interestCards.length) * 100);
    featureContent.innerHTML = `
      <h2>Interest Match</h2>
      <p>You finished this stranger's interest deck. The system turns fast choices into a possible opening.</p>
      <div class="feature-stage">
        <div class="match-card">
          <strong>${score}% match</strong>
          <span>Common interests: ${common.length ? common.map((card) => card.title).join(', ') : 'not enough yet'}</span>
          <span>Curiosity cards: ${curious.length ? curious.map((card) => card.title).join(', ') : 'none'}</span>
        </div>
      </div>
      <div class="feature-result">${common.length ? `Opening line: I noticed we both like ${common[0].title}. What got you into it?` : 'Opening line: I do not know your world yet, but one card made me curious.'}</div>
      <div class="feature-actions">
        <button data-small-talk="true">Have a small talk</button>
      </div>
    `;
    featureContent.querySelector('[data-small-talk]').addEventListener('click', () => {
      closeFeature();
      openNote();
    });
    return;
  }

  const card = interestCards[index];
  featureContent.innerHTML = `
    <h2>Interest Cards</h2>
    <p>Grab the card. Swipe left to pass, swipe right to like. After the deck ends, the OS estimates your possible overlap.</p>
    <div class="feature-stage">
      <div class="interest-deck">
        <div class="swipe-hint left">pass</div>
        <div class="swipe-hint right">like</div>
        <article class="interest-card" data-card-index="${index}">
          <img src="${card.image}" alt="${card.title}" draggable="false" />
          <div class="interest-copy">
            <strong>${card.title}</strong>
            <span>${card.body}</span>
          </div>
        </article>
      </div>
    </div>
    <div class="feature-result">${index + 1} / ${interestCards.length}</div>
  `;

  const cardEl = featureContent.querySelector('.interest-card');
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;
  let dragging = false;

  cardEl.addEventListener('pointerdown', (event) => {
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    cardEl.setPointerCapture(event.pointerId);
    cardEl.classList.add('is-dragging');
  });

  cardEl.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    dx = event.clientX - startX;
    dy = event.clientY - startY;
    const rotate = dx * 0.06;
    cardEl.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`;
    cardEl.dataset.swipe = dx > 40 ? 'like' : dx < -40 ? 'pass' : '';
  });

  cardEl.addEventListener('pointerup', (event) => {
    if (!dragging) return;
    dragging = false;
    cardEl.releasePointerCapture(event.pointerId);
    cardEl.classList.remove('is-dragging');
    if (Math.abs(dx) < Math.min(110, width * 0.19)) {
      cardEl.style.transform = '';
      cardEl.dataset.swipe = '';
      return;
    }
    const likedNext = dx > 0 ? [...liked, card] : liked;
    const dislikedNext = dx < 0 ? [...disliked, card] : disliked;
    const flyX = dx > 0 ? 680 : -680;
    cardEl.style.transform = `translate(${flyX}px, ${dy}px) rotate(${dx > 0 ? 22 : -22}deg)`;
    cardEl.style.opacity = '0';
    setTimeout(() => renderInterestFeature(index + 1, likedNext, dislikedNext), 260);
  });
}

function renderPlanFeature() {
  featureContent.classList.remove('is-interest-mode');
  featureContent.innerHTML = `
    <h2>Plan Together</h2>
    <p>Make a concrete invitation card with what, when, and where. Sending it opens the conversation and places the card in chat.</p>
    <div class="feature-stage">
      <form class="plan-form" id="planForm">
        <label>
          <span>What to do</span>
          <input name="activity" value="Weekend walk" maxlength="42" />
        </label>
        <label>
          <span>Time</span>
          <input name="time" value="Sat 4:00 PM" maxlength="28" />
        </label>
        <label>
          <span>Place</span>
          <input name="place" value="Riverside trail" maxlength="36" />
        </label>
        <label>
          <span>Other Message</span>
          <input name="message" value="Let's keep a small orbit for this plan." maxlength="90" />
        </label>
        <button type="submit">Send invitation</button>
      </form>
    </div>
    <div class="feature-result">The invitation will become a card message in your chat.</div>
  `;
  featureContent.querySelector('#planForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    sendPlanInvitation({
      activity: String(data.get('activity') || '').trim() || 'A small walk',
      time: String(data.get('time') || '').trim() || 'This weekend',
      place: String(data.get('place') || '').trim() || 'Somewhere nearby',
      message: String(data.get('message') || '').trim(),
    });
  });
}

function sendPlanInvitation(plan) {
  if (!selectedPlanet) return;
  const thread = getConversation(selectedPlanet.id);
  thread.push({
    side: 'me',
    type: 'plan-card',
    meta: `me · ${currentCopy(timeTarget).name}`,
    ...plan,
  });
  if (plan.message) {
    thread.push({
      side: 'me',
      meta: `me · ${currentCopy(timeTarget).name}`,
      text: plan.message,
    });
  }
  closeFeature();
  openNote();
}

function renderCheckinFeature(selectedIndex = 0) {
  featureContent.classList.remove('is-interest-mode');
  const selectedCard = checkinCards[selectedIndex] || checkinCards[0];
  featureContent.innerHTML = `
    <h2>Daily Check-in</h2>
    <p>Choose a small greeting card and send it to family as a gentle check-in.</p>
    <div class="feature-stage">
      <div class="checkin-card-picker">
        <div class="checkin-card-preview">
          <img src="${selectedCard.image}" alt="${selectedCard.title}" />
        </div>
        <div class="checkin-controls">
          <div class="feature-options">
            ${checkinCards.map((card, index) => `<button data-card-index="${index}" class="${index === selectedIndex ? 'is-selected' : ''}">${card.title}</button>`).join('')}
          </div>
          <label class="custom-checkin">
            <span>Write your own words</span>
            <textarea id="customCheckinText" maxlength="120" placeholder="e.g. I am a little tired today, but I am safe."></textarea>
          </label>
        </div>
      </div>
    </div>
    <div class="feature-actions">
      <button data-send-checkin="true">Send greeting card</button>
    </div>
    <div class="feature-result">This card will be sent to ${selectedPlanet.name}.</div>
  `;
  featureContent.querySelectorAll('[data-card-index]').forEach((button) => {
    button.addEventListener('click', () => renderCheckinFeature(Number(button.dataset.cardIndex)));
  });
  featureContent.querySelector('[data-send-checkin]').addEventListener('click', () => {
    const customText = featureContent.querySelector('#customCheckinText').value.trim();
    if (customText) {
      sendCheckinCard({
        title: 'Custom greeting',
        image: './assets/features/checkin-cards/custom-base.webp',
        customText,
      });
      return;
    }
    sendCheckinCard(selectedCard);
  });
}

function sendCheckinCard(card) {
  if (!selectedPlanet) return;
  const thread = getConversation(selectedPlanet.id);
  thread.push({
    side: 'me',
    type: 'greeting-card',
    meta: `me · ${currentCopy(timeTarget).name}`,
    title: card.title,
    image: card.image,
    customText: card.customText || '',
  });
  closeFeature();
  openNote();
}

timeline.addEventListener('input', () => {
  timeTarget = Number(timeline.value) / 100;
  updateLabels();
});

document.getElementById('zoomIn').addEventListener('click', () => {
  zoomTarget = Math.min(2.35, zoomTarget + 0.18);
});

document.getElementById('zoomOut').addEventListener('click', () => {
  zoomTarget = Math.max(0.55, zoomTarget - 0.18);
});

document.getElementById('resetView').addEventListener('click', () => {
  zoomTarget = 1;
  viewOffsetTarget = { x: 0, y: 0 };
  timeTarget = mapClockToTimeline();
  timeline.value = Math.round(timeTarget * 100);
  updateLabels();
});

document.getElementById('closeDetail').addEventListener('click', closePlanet);
featureAction.addEventListener('click', openFeature);
document.getElementById('leaveNote').addEventListener('click', () => {
  if (selectedPlanet && selectedPlanet.id === 'me') {
    openMailbox();
    return;
  }
  if (selectedPlanet && selectedPlanet.id === 'topic') {
    openMeeting();
    return;
  }
  openNote();
});
detailMailbox.addEventListener('click', (event) => {
  event.stopPropagation();
  openMailbox();
});
document.getElementById('closeNote').addEventListener('click', closeNote);
document.getElementById('closeFeature').addEventListener('click', closeFeature);
document.getElementById('closePreview').addEventListener('click', closeImagePreview);
document.getElementById('closeMeeting').addEventListener('click', closeMeeting);
startMeeting.addEventListener('click', openMeetingChat);
noteBack.addEventListener('click', openMailbox);
document.getElementById('sendNote').addEventListener('click', sendNote);
noteText.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendNote();
  }
});
detail.addEventListener('click', (event) => {
  if (event.target === detail) closePlanet();
});
noteComposer.addEventListener('click', (event) => {
  if (event.target === noteComposer) closeNote();
});
featurePanel.addEventListener('click', (event) => {
  if (event.target === featurePanel) closeFeature();
});
meetingPanel.addEventListener('click', (event) => {
  if (event.target === meetingPanel) closeMeeting();
});
meetingBoard.addEventListener('dragover', (event) => {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
});
meetingBoard.addEventListener('dragstart', (event) => {
  const item = event.target.closest('.meeting-planet');
  if (!item) return;
  event.dataTransfer.setData('text/plain', item.dataset.planetId);
  event.dataTransfer.effectAllowed = 'move';
});
meetingBoard.addEventListener('drop', (event) => {
  event.preventDefault();
  const planetId = event.dataTransfer.getData('text/plain');
  if (event.target.closest('.meeting-seat')) return;
  assignPlanetToSeat(planetId);
});
imagePreview.addEventListener('click', (event) => {
  if (event.target === imagePreview) closeImagePreview();
});

canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = event.clientX - rect.left;
  pointer.y = event.clientY - rect.top;
  if (dragState && !dragState.hitInteractive) {
    const dx = pointer.x - dragState.startX;
    const dy = pointer.y - dragState.startY;
    if (Math.hypot(dx, dy) > 3) dragState.dragged = true;
    viewOffsetTarget.x = dragState.startOffsetX + dx;
    viewOffsetTarget.y = dragState.startOffsetY + dy;
  }
  canvas.style.cursor =
    dragState && !dragState.hitInteractive
      ? 'grabbing'
      : hitPlanet() || hitPassingMeteor()
        ? 'pointer'
        : 'grab';
});

canvas.addEventListener('pointerleave', () => {
  pointer.x = -999;
  pointer.y = -999;
  dragState = null;
});

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = event.clientX - rect.left;
  pointer.y = event.clientY - rect.top;
  dragState = {
    startX: pointer.x,
    startY: pointer.y,
    startOffsetX: viewOffsetTarget.x,
    startOffsetY: viewOffsetTarget.y,
    hitInteractive: Boolean(hitPlanet() || hitPassingMeteor()),
    dragged: false,
  };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener('pointerup', (event) => {
  if (dragState) {
    canvas.releasePointerCapture(event.pointerId);
  }
});

canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = event.clientX - rect.left;
  pointer.y = event.clientY - rect.top;
  if (dragState?.dragged) {
    dragState = null;
    return;
  }
  dragState = null;
  const meteor = hitPassingMeteor();
  if (meteor) {
    openMeteor(meteor);
    return;
  }
  const p = hitPlanet();
  if (p) openPlanet(p);
});

canvas.addEventListener(
  'wheel',
  (event) => {
    if (window.parent !== window && !event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.12 : 0.12;
    zoomTarget = Math.max(0.55, Math.min(2.35, zoomTarget + delta));
  },
  { passive: false },
);

window.addEventListener('resize', resize);
resize();
updateLabels();
new MutationObserver(updateDateTime).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
updateDateTime();
setInterval(updateDateTime, 1000);

// Keep the orbit still while a story is open or the prototype is out of view.
const visit = document.getElementById('visit');
for (const p of planets) visit.add(new Option(p.name, p.id));
visit.onchange = () => {
  const planet = planets.find((p) => p.id === visit.value);
  if (planet) openPlanet(planet);
  visit.value = '';
};
const panels = new Map([
  [detail, closePlanet],
  [noteComposer, closeNote],
  [meetingPanel, closeMeeting],
  [featurePanel, closeFeature],
  [imagePreview, closeImagePreview],
]);
let inView = false,
  active = null,
  previousFocus;
function syncLayers() {
  const front = [...panels.keys()].filter((p) => p.classList.contains('is-open')).at(-1);
  if (front !== active) {
    if (!active) previousFocus = document.activeElement;
    for (const node of document.querySelector('.stage').children)
      node.inert = panels.has(node) ? node !== front : !!front;
    if (navigator.userActivation.isActive) {
      if (front)
        (front === noteComposer && noteContext !== 'mailbox'
          ? noteText
          : front.querySelector('.close')
        ).focus({ preventScroll: true });
      else previousFocus?.focus({ preventScroll: true });
    }
    active = front;
  }
  cancelAnimationFrame(frame);
  if (inView && !document.hidden && !front) frame = requestAnimationFrame(render);
}
const layers = new MutationObserver(syncLayers);
for (const p of panels.keys()) layers.observe(p, { attributes: true, attributeFilter: ['class'] });
document.addEventListener('visibilitychange', syncLayers);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && active) panels.get(active)();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncLayers();
}).observe(canvas);
syncLayers();
