/**
 * ------------------------------------------------------------------
 *  portfolio.js — ALL editable site content lives in this file.
 * ------------------------------------------------------------------
 *  Update text, links, skills, projects and education here.
 *  The page is rendered from this data, so you never need to touch
 *  the HTML to add a project or a timeline entry.
 *
 *  Icons: use any id from the SVG sprite at the bottom of index.html
 *  (e.g. "code", "chart", "network", "robot", "leaf", "cpu" ...).
 * ------------------------------------------------------------------
 */

/* ---------------------------------------------------------------- */
/*  Profile                                                          */
/* ---------------------------------------------------------------- */
export const profile = {
  name: 'Md. Awadhe Hossain',
  initials: 'AH',
  roles: ['Computer Science Student', 'Developer', 'AI & ML Enthusiast'],
  intro:
    'I build across the stack, from Python data pipelines and machine learning models ' +
    'to full-stack web and Android apps and the microcontrollers that sense and move. ' +
    'I like turning ideas into working products, and I learn best by building.',

  /** Phrases cycled by the typing animation in the hero. */
  currently: [
    'building BondhuNet, an offline campus messenger',
    'researching power-aware GPUs for AI',
    'shipping web and Android apps',
    'building BD-AgriData, a crop dataset',
    'solving problems in C and C++',
  ],
};

/* ---------------------------------------------------------------- */
/*  Contact                                                          */
/* ---------------------------------------------------------------- */
export const contact = {
  /** Shown in the contact section and used by the contact form. */
  email: 'awadhe12302@gmail.com',

  /** Phone: `display` is what visitors see, `tel` is the dialable number. */
  phone: {
    display: '+880 1821-947177',
    local: '01821947177',
    tel: '+8801821947177',
  },

  /** WhatsApp: number in international format without + or spaces. */
  whatsapp: {
    number: '8801821947177',
    message: 'Hi Awadhe, I found your portfolio and would like to get in touch.',
  },

  /**
   * Form backend. FormSubmit (https://formsubmit.co) delivers each message
   * to the email above with no account needed. The very first message sends
   * you an activation email: click "Activate Form" once and every message
   * after that arrives in your inbox.
   * Formspree also works: paste e.g. 'https://formspree.io/f/abcdwxyz'.
   * Leave empty to open the visitor's email app instead.
   */
  formEndpoint: 'https://formsubmit.co/ajax/awadhe12302@gmail.com',
};

/* ---------------------------------------------------------------- */
/*  Social profiles                                                  */
/*  `primary: true` → also listed as a contact method.               */
/* ---------------------------------------------------------------- */
export const socials = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@awadhehossain',
    url: 'https://github.com/awadhehossain',
    icon: 'github',
    primary: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/paraffin67',
    url: 'https://www.linkedin.com/in/paraffin67/',
    icon: 'linkedin',
    primary: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'paraffin67',
    url: 'https://www.facebook.com/paraffin67/',
    icon: 'facebook',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@paraffin67',
    url: 'https://www.instagram.com/paraffin67/',
    icon: 'instagram',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+880 1821-947177',
    url: 'https://wa.me/8801821947177',
    icon: 'whatsapp',
  },
];

/* ---------------------------------------------------------------- */
/*  About                                                            */
/* ---------------------------------------------------------------- */
export const about = {
  paragraphs: [
    'I study Computer Science and Engineering, and most of what I build sits where code ' +
      'meets the real world. I use Python to analyse data and train machine learning models, ' +
      'and C and C++ to program the microcontrollers that act on the results.',
    'Robotics is where it all comes together: sensors feed data in, an algorithm makes a ' +
      'decision, and motors carry it out. Getting that loop right takes careful problem ' +
      'solving, and that is the part I enjoy most.',
    'I am always learning something new, whether it is a library, a board, or a cleaner ' +
      'way to structure a program.',
  ],
  focus: [
    {
      icon: 'layers',
      title: 'Computer Science & Engineering',
      text: 'Algorithms, data structures and the fundamentals of how software really runs.',
    },
    {
      icon: 'chart',
      title: 'Python & data analytics',
      text: 'Cleaning, exploring and visualising data to find out what it actually says.',
    },
    {
      icon: 'network',
      title: 'Machine learning & AI',
      text: 'Building, training and evaluating models with scikit-learn and TensorFlow.',
    },
    {
      icon: 'robot',
      title: 'Robotics & embedded systems',
      text: 'Arduino, ESP32 and Raspberry Pi projects that sense their surroundings and respond.',
    },
    {
      icon: 'bulb',
      title: 'Problem solving & learning',
      text: 'Breaking hard problems into small, testable steps, and picking up new tools on the way.',
    },
  ],
};

/* ---------------------------------------------------------------- */
/*  Skills                                                           */
/*  `layout` maps to a grid area in css/sections.css (bento grid).   */
/* ---------------------------------------------------------------- */
export const skillGroups = [
  {
    id: 'programming',
    layout: 'prog',
    icon: 'code',
    title: 'Programming',
    blurb: 'The languages I write every week, from quick scripts to low-level firmware.',
    skills: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'ml',
    layout: 'ml',
    icon: 'network',
    title: 'Machine Learning',
    blurb: 'Models that learn patterns from data and make predictions on new inputs.',
    skills: ['Machine Learning fundamentals', 'TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV'],
    illustration: true,
  },
  {
    id: 'data',
    layout: 'data',
    icon: 'chart',
    title: 'Data Science',
    blurb: 'Turning raw, messy data into clear numbers and charts.',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Jupyter'],
  },
  {
    id: 'web',
    layout: 'web',
    icon: 'globe',
    title: 'Web & Mobile',
    blurb: 'Full-stack web apps and their Android versions, from the 3D front end to the database.',
    skills: ['React', 'Vite', 'Tailwind', 'Three.js', 'Node.js', 'Express', 'Spring Boot', 'MySQL', 'Firebase', 'FastAPI', 'Capacitor (Android)'],
  },
  {
    id: 'hardware',
    layout: 'hw',
    icon: 'cpu',
    title: 'Hardware',
    blurb: 'Microcontrollers and single-board computers for robotics and IoT.',
    skills: ['Arduino', 'ESP32', 'Raspberry Pi'],
  },
  {
    id: 'tools',
    layout: 'tools',
    icon: 'terminal',
    title: 'Tools',
    blurb: 'Version control, an editor set up for speed, and design tools.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Figma', 'Canva', 'Photoshop'],
  },
];

/* ---------------------------------------------------------------- */
/*  Projects                                                         */
/*  - `category` must match one of the `projectFilters` ids below.   */
/*  - `image` (1200 px) and `imageSmall` (640 px): .webp/.jpg/.png.  */
/*  - `github`: link to the repository.                              */
/*  - `demo`:   link to a live demo or video. Leave '' and the card   */
/*              shows a "View Details" button that opens a modal.     */
/* ---------------------------------------------------------------- */
const GITHUB_REPOS = 'https://github.com/awadhehossain?tab=repositories';

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web apps', icon: 'globe' },
  { id: 'robotics', label: 'Robotics', icon: 'robot' },
  { id: 'iot', label: 'IoT', icon: 'leaf' },
  { id: 'ml', label: 'Machine learning', icon: 'network' },
  { id: 'data', label: 'Data analytics', icon: 'chart' },
  { id: 'research', label: 'Research', icon: 'bulb' },
];

export const projects = [
  {
    id: 'pani',
    title: 'Pani: Daily Water Tracker',
    category: 'web',
    image: 'assets/images/projects/pani.webp',
    imageSmall: 'assets/images/projects/pani-640.webp',
    imageAlt: 'Pani in dark mode: a man at a carved wooden table with a glass of water, daily, weekly, monthly and yearly goal rings on the left and the pour controls on the right',
    summary:
      'A daily water tracker in Bangla and English. Choose how much is in the glass, press ' +
      'Drink, and a 3D character drinks it while your goals fill.',
    details:
      'Pani ("water") suggests a daily goal from your age and weight, or takes your own, and ' +
      'follows it across the week, month and year. The man, the table and the glass are built ' +
      'in Three.js with no model files: his arm bends at the elbow and wrist, and the water ' +
      'stays level as the glass tips.',
    features: [
      'Daily, weekly, monthly and yearly goals with progress rings and streaks',
      'Calendar of filled days, plus reports to save as PDF or CSV in Bangla or English',
      'Reminders counted from the last drink, with a Ramadan mode',
      'Google sign-in to sync devices, protected by per-user Firestore rules, or no account at all',
      'Works offline and installs like an app, dark and light mode, 35 unit tests',
      'Android app with reminders that arrive while the app is closed, and a button in each reminder that logs the glass',
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'Firebase', 'Vite', 'Capacitor'],
    github: 'https://github.com/awadhehossain/Drinking_Water_Tracker',
    demo: 'https://pani-water-tracker.vercel.app',
  },
  {
    id: 'zakat-calculator',
    title: 'Zakat Calculator',
    category: 'web',
    image: 'assets/images/projects/zakat-calculator.webp',
    imageSmall: 'assets/images/projects/zakat-calculator-640.webp',
    imageAlt: 'Zakat Calculator result page at night: a 3D character waving on a patterned rug beside gold, silver and cash, with the zakat due and the full calculation',
    summary:
      'A 3D zakat calculator for Bangladesh, in Bangla and English. Pick what you own and ' +
      'watch it appear beside the character as your zakat is worked out.',
    details:
      'The app checks the nisab, subtracts debts and shows every line of the calculation by the ' +
      'rules of the Hanafi school, with sources. It then links to the official donation pages of ' +
      'known foundations and never collects or holds money itself. It is a helper for the ' +
      'calculation, not a fatwa.',
    features: [
      'Gold, silver, cash, savings, shares, business goods and debts, with taka and bhori units',
      'Real-time 3D scene in Three.js, with a drawn version for devices that cannot run it',
      'Full report as a PDF in Bangla or English, made on the device',
      'Optional Google sign-in to save each year, protected by per-user Firestore rules',
      'Day and night themes, keyboard and screen reader support, 75 unit tests',
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'Firebase', 'Tailwind'],
    github: 'https://github.com/awadhehossain/Zakat_Calculator',
    demo: 'https://zakat-calculator-olive.vercel.app',
  },
  {
    id: 'fundbridge',
    title: 'FundBridge',
    category: 'web',
    image: 'assets/images/projects/fundbridge.webp',
    imageSmall: 'assets/images/projects/fundbridge-640.webp',
    imageAlt: 'Illustration of a mutual fund NAV history chart beside a crowdfunding progress card and an AI assistant card',
    summary:
      'A web platform for the Bangladesh market that combines a mutual fund marketplace with ' +
      'an investment crowdfunding marketplace. Software Engineering Lab project.',
    details:
      'FundBridge is an academic prototype: every investment and contribution is simulated. ' +
      'Investors browse real DSE-listed and open-end funds with sourced NAV history, compare ' +
      'them and track a simulated portfolio, while organizers run crowdfunding campaigns that ' +
      'admins review. A separate AI assistant answers questions from FundBridge documents and data.',
    features: [
      'Fund list, search, filters, comparison and NAV history for 16 real funds',
      'Five roles with admin review, a four-eyes rule and an audit log',
      'Crowdfunding campaigns with all-or-nothing deadlines and contribution limits',
      'Simulated portfolio with holdings valued at NAV and PDF and CSV reports',
      'AI assistant in English and Bangla that cites a source for every statement',
    ],
    tech: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MySQL', 'FastAPI'],
    github: 'https://github.com/awadhehossain/Mutual_Fund',
    demo: '',
  },
  {
    id: 'bondhunet',
    title: 'BondhuNet',
    category: 'web',
    image: 'assets/images/projects/bondhunet.webp',
    imageSmall: 'assets/images/projects/bondhunet-640.webp',
    imageAlt: 'BondhuNet in dark mode: campus channels on the left, a general chat in the middle and nearby laptops on the network panel',
    summary:
      'An offline-first campus messenger by Team ERROR 404 that keeps students and teachers ' +
      'talking over local Wi-Fi, with no internet needed.',
    details:
      'BondhuNet is built for internet shutdowns. Laptops find each other with UDP peer ' +
      'discovery and sync messages, removals and channel changes over TCP sockets (gossip), ' +
      'so the feed updates live from laptop to laptop. Each role (Student, Class representative, ' +
      'Teacher, Admin) has fixed tasks, and sign-in uses a two-step code that works without internet.',
    features: [
      'UDP peer discovery running on its own threads',
      'Laptop-to-laptop sync over TCP sockets (gossip), with a live feed',
      'Student, Class representative, Teacher and Admin roles with fixed tasks',
      'Two-step sign-in with a campus code or an SMS code, university emails only',
      'Official notices, channel tools, a Network page and CSRF protection',
    ],
    tech: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL', 'UDP / TCP sockets'],
    github: 'https://github.com/awadhehossain/Bondhu_Net',
    demo: '',
  },
  {
    id: 'danascope',
    title: 'DanaScope',
    category: 'ml',
    image: 'assets/images/projects/danascope.webp',
    imageSmall: 'assets/images/projects/danascope-640.webp',
    imageAlt: 'Illustration of a mosquito wingbeat waveform and its frequency features feeding a model that flags Aedes aegypti with a dengue alert',
    summary:
      'Detects dengue mosquitoes by their wingbeats: classifies the species from a short ' +
      'recording and flags Aedes, the dengue carrier. AI Lab project.',
    details:
      'Every mosquito species beats its wings at its own speed, so the wingbeat works like a ' +
      'fingerprint. DanaScope turns short wingbeat clips into numerical features and compares ' +
      'four classical models on the same features, data split and metrics, for two tasks: ' +
      'which of 6 species it is, and whether it is an Aedes mosquito or not.',
    features: [
      'Logistic Regression, Decision Tree, Random Forest and SVM compared fairly',
      'Features: wingbeat frequency and harmonics, MFCCs, spectral and band energies',
      'Trained on sensor recordings, tested on real smartphone recordings',
      'Noise test with fan and traffic noise added to the clips',
      'Small models that could run inside a low-cost smart trap',
    ],
    tech: ['Python', 'Scikit-learn', 'Audio features', 'Machine learning'],
    github: 'https://github.com/awadhehossain/DanaScope',
    demo: '',
  },
  {
    id: 'gpu-power-research',
    title: 'Power-Aware GPU Architecture for AI',
    category: 'research',
    image: 'assets/images/projects/gpu-research.webp',
    imageSmall: 'assets/images/projects/gpu-research-640.webp',
    imageAlt: 'Illustration of an NVIDIA RTX 5060 Ti graphics card linked to three cards: the five precisions, a power-limit slider from lower caps to the 180 W default, and the metrics measured every run',
    summary:
      'Research on how numerical precision and the GPU power limit, separately and together, ' +
      'change the energy, speed and accuracy of AI inference on an NVIDIA RTX 5060 Ti 16GB.',
    details:
      'AI models answer millions of requests, so the energy each prediction costs adds up. ' +
      'The study changes two knobs at once, precision (FP32, TF32, FP16, BF16 and INT8, all in ' +
      'TensorRT) and the GPU power limit, on ResNet-50 and BERT-base at three batch sizes, to ' +
      'find the lowest-energy setting that keeps accuracy close to FP32. Research paper in ' +
      'progress with my supervisor, Prof. Dr. Md. Motaharul Islam (UIU).',
    features: [
      '5 precisions × 4 power limits × 2 models × 3 batch sizes: 120 configurations, 3 repeats each',
      'Energy per inference from the GPU\'s own NVML energy counter, plus latency, throughput and accuracy',
      'Fair setup: one backend for every precision, random run order and a fixed fan speed',
      'Two-way ANOVA to test whether the best power limit depends on the precision',
    ],
    tech: ['Python', 'TensorRT', 'PyTorch', 'NVML', 'CUDA'],
    github: '',
    demo: '',
  },
  {
    id: 'bd-agridata',
    title: 'BD-AgriData',
    category: 'data',
    image: 'assets/images/projects/bd-agridata.webp',
    imageSmall: 'assets/images/projects/bd-agridata-640.webp',
    imageAlt: 'Illustration of a dataset entry for rice with its Bangla and scientific names, seasons, diseases and pests, beside an A to Z list of crops',
    summary:
      'A dataset of Bangladesh\'s crops in progress, with one complete entry per crop, from its ' +
      'Bangla and scientific names to its diseases and pests.',
    details:
      'BD-AgriData aims to cover every agricultural crop grown in Bangladesh, category by ' +
      'category and with all of its varieties, so that a single entry tells you everything ' +
      'about a crop. Every entry includes the growing season, along with pests, the ' +
      'pesticides used against them and pictures of each disease.',
    features: [
      'One A–Z entry per crop, grouped by category, with every variety',
      'Bangla name, scientific name, growing season and suitable soil',
      'Diseases with pictures, pests and the pesticides used against them',
    ],
    tech: ['Dataset', 'Agriculture', 'Bangladesh'],
    github: '',
    demo: '',
  },
  {
    id: 'mizan',
    title: 'Mizan: Good & Bad Deeds Tracker',
    category: 'web',
    image: 'assets/images/projects/mizan.webp',
    imageSmall: 'assets/images/projects/mizan-640.webp',
    imageAlt: 'Mizan dashboard: a smiling 3D emoji face marked Radiant, quick-add deed buttons and progress rings for today and this week',
    summary:
      'A private web app for tracking everyday good and bad deeds, with goals, reports and a ' +
      '3D emoji face that brightens as your good grows.',
    details:
      'Mizan ("the scale") lets you log a deed in two taps, set daily, weekly, monthly or yearly ' +
      'goals and reflect with reports you can export to PDF or CSV. A procedurally built 3D face ' +
      'moves through seven moods, and the interface has a modern Islamic theme with Hijri dates.',
    features: [
      'Google or email sign-in, with each user able to see only their own data',
      'Goals for every period, progress rings and a streak counter',
      '3D mood face with seven states, built in Three.js with no model files',
      'Reports with charts, a calendar heatmap and PDF or CSV export',
      'Works offline and syncs later, dark and light mode',
    ],
    tech: ['React', 'Vite', 'Three.js', 'Firebase', 'Tailwind'],
    github: 'https://github.com/awadhehossain/Mizan',
    demo: 'https://mizan-ochre-nu.vercel.app',
  },
  {
    id: 'salah-tracker',
    title: 'Salah Tracker',
    category: 'web',
    image: 'assets/images/projects/salah-tracker.webp',
    imageSmall: 'assets/images/projects/salah-tracker-640.webp',
    imageAlt: 'Salah Tracker home page: the headline Never lose track of a single salah, the five prayer chips and a crescent moon with orbiting orbs',
    summary:
      'A web app for tracking the five daily prayers. Sign in with Google and your tracker ' +
      'follows you to every device.',
    details:
      'Tick off Fajr to Isha in one tap, pick any year or month, and see the whole year as a ' +
      'heatmap with streaks and insights. Prayer times are calculated on the device, and a ' +
      'Three.js sky shows five orbs that light up as you complete each prayer.',
    features: [
      'One-tap check-in for all five prayers, with Jumu\'ah on Fridays',
      'Year heatmap, streaks, perfect days and a breakdown by prayer',
      'Optional prayer times calculated on the device, with the Hijri date',
      'Offline-first, with live sync across devices and a guest mode',
      'Weekly, monthly and yearly reports you can download as a PDF',
      'Android app with prayer-time notifications and a Mark as prayed button, synced with the website',
      '3D sky in Three.js, dark and light mode',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Three.js', 'Firebase', 'Capacitor'],
    github: 'https://github.com/awadhehossain/Salah-Tracker',
    demo: 'https://salah-tracker-wu53.vercel.app',
  },
  {
    id: 'autonomous-robot',
    title: 'Autonomous Navigation Robot',
    category: 'robotics',
    image: 'assets/images/projects/autonomous-robot.webp',
    imageSmall: 'assets/images/projects/autonomous-robot-640.webp',
    imageAlt: 'Four-wheeled robot car whose ultrasonic sensor sweeps a beam across a block and a traffic cone',
    summary:
      'A self-driving rover that reads its distance sensors, decides on a path in real time ' +
      'and steers around obstacles without a remote control.',
    details:
      'The robot runs a continuous sense, decide and act loop on a microcontroller. ' +
      'Ultrasonic and infrared sensors measure the space around it, a decision routine picks ' +
      'the clearest direction, and PWM signals drive the motors through an H-bridge.',
    features: [
      'Ultrasonic and IR sensing for obstacle detection',
      'Real-time steering logic written in C++',
      'PWM motor speed control through an H-bridge driver',
      'Modular code so new sensors can be added easily',
    ],
    tech: ['C++', 'Arduino', 'ESP32', 'Ultrasonic sensors', 'Motor driver'],
    github: GITHUB_REPOS,
    demo: '',
  },
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture System',
    category: 'iot',
    image: 'assets/images/projects/smart-agriculture.webp',
    imageSmall: 'assets/images/projects/smart-agriculture-640.webp',
    imageAlt: 'Raised bed of seedlings with a soil moisture probe wired to an ESP32 node sending readings over Wi-Fi',
    summary:
      'An ESP32 sensor node that tracks soil moisture, temperature and humidity, and waters ' +
      'the crops automatically when the soil gets too dry.',
    details:
      'Sensors in the field report soil and air conditions to an ESP32, which switches a ' +
      'water pump on and off based on moisture thresholds and sends readings over Wi-Fi so ' +
      'the field can be monitored remotely.',
    features: [
      'Soil moisture, temperature and humidity sensing',
      'Automatic pump control using moisture thresholds',
      'Wi-Fi data logging for remote monitoring',
      'Power-aware sleep cycles for longer field use',
    ],
    tech: ['ESP32', 'C++', 'IoT', 'Sensors', 'Wi-Fi'],
    github: GITHUB_REPOS,
    demo: '',
  },
  {
    id: 'crop-health-classifier',
    title: 'Crop Health Classifier',
    category: 'ml',
    image: 'assets/images/projects/ml-classifier.webp',
    imageSmall: 'assets/images/projects/ml-classifier-640.webp',
    imageAlt: 'Leaf with early blight lesions marked by detection boxes, feeding a neural network that outputs early blight',
    summary:
      'A TensorFlow image classifier that spots signs of disease in photos of leaves, ' +
      'trained and evaluated on a labelled plant dataset.',
    details:
      'Leaf images are resized, normalised and augmented, then used to train a convolutional ' +
      'neural network. The model is evaluated on a held-out test set and can be exported to ' +
      'run on a Raspberry Pi in the field.',
    features: [
      'Image preprocessing and augmentation pipeline',
      'Convolutional neural network built with TensorFlow and Keras',
      'Accuracy, precision, recall and confusion-matrix evaluation',
      'Exportable model for edge devices',
    ],
    tech: ['Python', 'TensorFlow', 'NumPy', 'Matplotlib'],
    github: GITHUB_REPOS,
    demo: '',
  },
  {
    id: 'data-analytics',
    title: 'Exploratory Data Analysis',
    category: 'data',
    image: 'assets/images/projects/data-analytics.webp',
    imageSmall: 'assets/images/projects/data-analytics-640.webp',
    imageAlt: 'Laptop showing an exploratory data analysis dashboard, with floating scatter and bar charts',
    summary:
      'A Python workflow that cleans a real-world dataset, explores its trends and turns the ' +
      'findings into clear visual reports.',
    details:
      'The analysis starts with cleaning and feature engineering in Pandas, moves through ' +
      'statistical summaries and correlation analysis, and ends with charts and a baseline ' +
      'predictive model that put the findings in context.',
    features: [
      'Data cleaning and feature engineering with Pandas',
      'Statistical summaries and correlation analysis',
      'Clear, labelled charts with Matplotlib',
      'Baseline predictive model with scikit-learn',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Jupyter'],
    github: GITHUB_REPOS,
    demo: '',
  },
];

/* ---------------------------------------------------------------- */
/*  Education timeline (oldest first — the line fills as you scroll) */
/*  `facts` are shown as small labelled pills; `highlight: true`     */
/*  makes one stand out (used for results).                          */
/* ---------------------------------------------------------------- */
export const education = [
  {
    period: 'Secondary',
    title: 'Secondary School Certificate (SSC)',
    institution: 'Buzruk Srikundi M.A. Hamid High School',
    description:
      'Where my interest in computers, mathematics and figuring out how things work began.',
    facts: [
      { label: 'Subject', value: 'Science' },
      { label: 'Batch', value: '2020' },
      { label: 'GPA', value: '5.00 / 5.00', highlight: true },
    ],
    tags: ['Mathematics', 'Science'],
  },
  {
    period: 'Higher secondary',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Dhaka Residential Model College',
    description:
      'Built the foundation in mathematics and physics that led me to study computer science.',
    facts: [
      { label: 'Subject', value: 'Science' },
      { label: 'Batch', value: '2022' },
      { label: 'GPA', value: '5.00 / 5.00', highlight: true },
    ],
    tags: ['Mathematics', 'Physics'],
  },
  {
    period: 'Undergraduate',
    title: 'B.Sc. in Computer Science & Engineering',
    institution: 'United International University',
    description:
      'Majoring in AI & Data Science, alongside algorithms, data structures, object-oriented ' +
      'programming, computer architecture and software engineering.',
    facts: [
      { label: 'Major', value: 'AI & Data Science' },
      { label: 'CGPA', value: '3.63 / 4.00', highlight: true },
    ],
    tags: ['Machine learning', 'Algorithms', 'Data structures', 'OOP'],
    current: true,
  },
  {
    period: 'Ongoing',
    title: 'Independent work in AI, ML & robotics',
    institution: 'Projects and self-study',
    description:
      'Going beyond the syllabus with machine learning, data analytics and embedded ' +
      'projects on Arduino, ESP32 and Raspberry Pi.',
    tags: ['Machine learning', 'Data analytics', 'Embedded systems'],
  },
];
