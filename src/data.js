// All content comes from the resume and public GitHub profile. Edit here to update the site.
export const profile = {
  name: 'Abhinav Bijagare',
  email: 'abhinav.bijagare@gmail.com',
  phone: '+91 9820161629',
  phoneHref: 'tel:+919820161629',
  location: 'Navi Mumbai, India',
  github: 'https://github.com/abhinavbijagare',
  linkedin: 'https://www.linkedin.com/in/abhinav-bijagare/',
  resume: '/Abhinav_Bijagare_Resume.pdf',
}

export const skills = [
  { title: 'Languages', items: ['Python', 'Java', 'HTML', 'CSS'] },
  { title: 'Databases', items: ['MongoDB'] },
  { title: 'Backend', items: ['Java Spring Boot', 'RESTful services', 'Unit testing'] },
  { title: 'AI and data', items: ['Artificial Intelligence', 'Prompt Engineering', 'OpenCV', 'MediaPipe', 'NumPy', 'Data Analysis', 'Data Visualization', 'Tableau'] },
  { title: 'IoT and hardware', items: ['Arduino', 'ESP32', 'Soil-moisture sensors'] },
  { title: 'Tools', items: ['AI-assisted development', 'MS Office', 'Excel'] },
]

export const projects = [
  {
    name: 'AirCanvas', featured: true, repo: 'https://github.com/abhinavbijagare/AirCanvas',
    desc: 'A real-time drawing application controlled entirely by hand gestures. Your webcam tracks your hand, so you can draw in the air without touching the screen.',
    features: ['Real-time hand tracking through the webcam', 'Gesture-based drawing'],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
  },
  {
    name: 'AgriSense', date: 'Sep 2026 – Nov 2026',
    desc: 'A smart irrigation system built with Arduino/ESP32 that waters automatically when soil moisture drops below a set threshold, with added pesticide detection.',
    features: ['Automated watering from soil-moisture readings', 'Pesticide detection module', 'Reduced manual watering in the test setup'],
    tech: ['Arduino', 'ESP32', 'IoT sensors'],
  },
  {
    name: 'HateSpeechDetection', repo: 'https://github.com/abhinavbijagare/HateSpeechDetection',
    desc: 'A machine learning project that classifies tweets as hate speech, offensive language or neutral content.',
    features: ['Three-class text classification'],
    tech: ['Python', 'Machine learning', 'Jupyter'],
  },
  {
    name: 'StockSphere', date: 'Mar 2025 – May 2025',
    desc: 'An inventory management application for tracking stock, calculating inventory and supporting logistics operations.',
    features: ['Stock tracking', 'Inventory calculations'],
    tech: ['Python'],
  },
  {
    name: 'NeonHand', repo: 'https://github.com/abhinavbijagare/NeonHand',
    desc: 'A browser experiment that uses your webcam and hand gestures to control a real-time neon visual.',
    features: ['Webcam hand-gesture control', 'Runs in the browser'],
    tech: ['HTML', 'JavaScript'],
  },
  {
    name: 'BinBuddy', repo: 'https://github.com/abhinavbijagare/BinBuddy',
    desc: 'A student project that promotes responsible e-waste recycling by helping users find nearby recycling centres, schedule pickups and learn proper disposal methods.',
    features: ['Recycling centre discovery', 'Pickup scheduling', 'E-waste disposal guidance'],
    tech: ['HTML'],
  },
  {
    name: 'Campus Bites', date: 'Jul 2024 – Sep 2024',
    desc: 'A food-ordering application for college students and faculty. Pre-ordering meals cuts waiting time and queues.',
    features: ['Meal pre-ordering', 'Shorter queues on campus'],
    tech: ['Application development'],
  },
]

export const moreRepos = [
  { name: 'Movie-Recommender', url: 'https://github.com/abhinavbijagare/Movie-Recommender', note: 'Suggests movies by mood and genre' },
  { name: 'TextToSpeech', url: 'https://github.com/abhinavbijagare/TextToSpeech', note: 'Python app that converts text into speech' },
]

export const experience = {
  role: 'Software Development Engineering (Web) Intern',
  org: 'Gayatri Electrical Corporation, Navi Mumbai',
  date: 'Sep 2025 – Nov 2025',
  points: [
    'Designed and built a full-stack website covering the company’s services, profile and projects.',
    'Used AI tools to speed up development, write and refine code, and troubleshoot issues.',
    'Tested and deployed the site, giving the company an online presence where clients can browse services and send enquiries.',
    'Built it as a business platform so prospective clients can request work details and start conversations.',
  ],
}

export const activities = [
  { title: 'InnoSpark Ideathon', text: 'Took part in an ideathon that called for creative thinking and problem-solving.' },
  { title: 'Photography and videography', text: 'Documented college events through photos and video.' },
  { title: 'Academic and technical projects', text: 'Worked in teams on projects, building teamwork, leadership and team-management skills.' },
]

export const education = [
  { title: 'B.E., Information Technology', place: 'Saraswati College of Engineering, Kharghar', date: '2023 – 2028', note: 'Currently pursuing' },
  { title: 'Senior Secondary (XII), Science', place: 'St. Mary’s High School & Jr. College · Maharashtra State Board', date: '2023', note: '66.75%' },
  { title: 'Secondary (X)', place: 'St. Mary’s High School & Jr. College · Maharashtra State Board', date: '2021', note: '65.50%' },
]

export const certs = [
  { title: 'Hewlett Packard Enterprise Software Engineering Job Simulation', by: 'Virtual', date: 'Dec 2026', text: 'Wrote a proposal for a RESTful web service, built a Java Spring Boot server that handles HTTP requests and JSON uploads, and wrote unit tests for it.' },
  { title: 'Deloitte Australia Data Analytics Job Simulation (Forage)', by: 'Virtual', date: 'Dec 2026', text: 'Analysed data in a forensic technology scenario, built a Tableau dashboard and used Excel to classify data and draw business conclusions.' },
  { title: 'Full Stack Python Programming', by: 'Coders Technology, Navi Mumbai', date: 'Nov 2026 – Present', text: 'In progress. Building programming fundamentals, problem-solving and hands-on coding practice.' },
  { title: 'Cyber Security Bootcamp', by: 'DSCI, Virtual', date: 'Nov 2026', text: 'Hands-on training with industry-standard security tools, techniques and practices.' },
]
