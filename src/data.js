
// Keep portfolio content in one place so future updates are straightforward.
export const profile = {
  name: 'Abhinav Bijagare',
  headline: 'AI Developer & Full-Stack Web Developer',
  email: 'abhinav.bijagare@gmail.com',
  phone: '+91 9820161629',
  phoneHref: 'tel:+919820161629',
  location: 'Navi Mumbai, India',
  github: 'https://github.com/abhinavbijagare',
  linkedin: 'https://www.linkedin.com/in/abhinav-bijagare/',
  website: 'https://my-portfolio-wheat-delta-30.vercel.app/',
  resume: '/Abhinav_Bijagare_Resume.pdf',
}

export const skills = [
  { title: 'Programming and web', items: ['Python', 'Java', 'JavaScript', 'React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend and databases', items: ['Java Spring Boot', 'REST APIs', 'MongoDB', 'Unit testing'] },
  { title: 'AI, machine learning and computer vision', items: ['AI-assisted development', 'Prompt Engineering', 'OpenCV', 'MediaPipe', 'NumPy', 'scikit-learn', 'Pandas'] },
  { title: 'Tools and analytics', items: ['Git', 'GitHub', 'Jupyter Notebook', 'Tableau', 'Microsoft Excel', 'Framer Motion'] },
]

export const projects = [
  {
    name: 'Automated Video Dubbing System',
    kind: 'Python',
    repo: 'https://github.com/abhinavbijagare/automated-dubbing-system',
    desc: 'A command-line tool that turns video URLs into English-dubbed videos by transcribing and translating speech, synthesizing natural-sounding audio, and synchronizing it with the original video.',
    features: ['Downloads supported video links with yt-dlp', 'Transcribes and translates speech with faster-whisper', 'Generates and synchronizes neural voice audio with Edge TTS and FFmpeg', 'Caches intermediate work so interrupted jobs can resume'],
    tech: ['Python', 'faster-whisper', 'yt-dlp', 'Edge TTS', 'FFmpeg', 'NumPy'],
  },
  {
    name: 'Hate Speech Detection',
    kind: 'Machine learning',
    repo: 'https://github.com/abhinavbijagare/HateSpeechDetection',
    desc: 'A machine-learning project that classifies tweets into three categories: hate speech, offensive language, or neither.',
    features: ['Text cleaning and preprocessing', 'CountVectorizer bag-of-words representation', 'Decision-tree classification for three classes'],
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Jupyter'],
  },
  {
    name: 'AirCanvas',
    kind: 'Computer vision',
    repo: 'https://github.com/abhinavbijagare/AirCanvas',
    desc: 'A real-time computer-vision drawing application that lets users draw in the air with their index finger using a webcam, without touching the screen.',
    features: ['Live webcam feed and MediaPipe hand tracking', 'Gesture-controlled drawing, colour selection and erasing', 'On-screen status display and adjustable brush thickness'],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
  },
  {
    name: 'NeonHand',
    kind: 'Computer vision',
    repo: 'https://github.com/abhinavbijagare/NeonHand',
    desc: 'A customized browser experiment exploring hand-gesture control of real-time neon visuals, using webcam tracking and GPU-rendered effects.',
    features: ['Live hand tracking and gesture interactions', 'Interactive neon effects and visual styles', 'Mouse fallback when camera access is unavailable'],
    tech: ['JavaScript', 'Three.js', 'MediaPipe', 'WebGL', 'Vite'],
  },
  {
    name: 'Living ASCII Portrait',
    kind: 'Web',
    repo: 'https://github.com/abhinavbijagare/living-ascii-portrait',
    desc: 'A browser-based ASCII portrait maker that converts photos into animated, downloadable ASCII art.',
    features: ['Photo-to-ASCII conversion', 'Animated portrait effects', 'Downloadable ASCII artwork'],
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'BinBuddy',
    kind: 'Web',
    repo: 'https://github.com/abhinavbijagare/BinBuddy',
    desc: 'An e-waste recycling platform concept for educational and corporate institutions, helping users discover recycling centres, arrange pickups and learn responsible disposal.',
    features: ['Recycling-centre discovery with map support', 'E-waste pickup scheduling', 'Guidance on safe and responsible disposal'],
    tech: ['HTML', 'CSS', 'JavaScript', 'JSP', 'Leaflet.js', 'OpenStreetMap'],
  },
  {
    name: 'CampusBites',
    kind: 'Web',
    desc: 'A campus food-ordering application concept for students and faculty. Users can browse a menu and order ahead to reduce queues at college food counters.',
    features: ['Food menu and cart flow', 'Order-ahead checkout experience', 'Designed for students and faculty'],
    tech: ['React', 'Framer Motion', 'LocalStorage'],
  },
  {
    name: 'AgriSense',
    kind: 'IoT',
    date: 'Sep 2026 – Nov 2026',
    desc: 'An IoT-based smart irrigation project that monitors soil moisture and automates watering when the moisture level falls below a set threshold, alongside a pesticide-detection component.',
    features: ['Soil-moisture monitoring', 'Automatic watering based on sensor readings', 'Pesticide-detection component'],
    tech: ['Arduino', 'ESP32', 'IoT sensors'],
  },
  {
    name: 'StockSphere',
    kind: 'Python',
    date: 'Mar 2025 – May 2025',
    desc: 'A Python-based inventory management project designed to track stock, calculate inventory and support day-to-day logistics operations.',
    features: ['Stock tracking', 'Inventory calculations', 'Logistics-focused workflows'],
    tech: ['Python'],
  },
]

export const moreRepos = [
  { name: 'Movie-Recommender', url: 'https://github.com/abhinavbijagare/Movie-Recommender', note: 'Suggests movies by selected genres and preferences' },
  { name: 'TextToSpeech', url: 'https://github.com/abhinavbijagare/TextToSpeech', note: 'Python project that converts written text into speech' },
]

export const experience = {
  role: 'Software Development Engineering (Web) Intern',
  org: 'Gayatri Electrical Corporation, Navi Mumbai',
  date: 'Sep 2025 – Nov 2025',
  repo: 'https://github.com/abhinavbijagare/gayatrielectricalcorporation',
  points: [
    'Designed and developed a responsive company website presenting its services, profile and project information.',
    'Used AI tools to research implementation approaches, refine code and troubleshoot development issues.',
    'Tested and deployed the website, including contact and enquiry functionality for prospective clients.',
  ],
}

export const activities = [
  { title: 'InnoSpark Ideathon', text: 'Participated in an ideathon focused on creative thinking, idea development and problem-solving.' },
  { title: 'Photography and videography', text: 'Documented college activities and events through photography and video.' },
  { title: 'Team projects and presentations', text: 'Collaborated with peers and developed teamwork, communication, leadership and coordination skills.' },
]

export const education = [
  { title: 'B.E., Information Technology', place: 'Saraswati College of Engineering, Kharghar', date: '2023 – 2028', note: 'Currently pursuing' },
  { title: 'Senior Secondary (XII), Science', place: 'St. Mary’s High School & Jr. College · Maharashtra State Board', date: '2023', note: '66.75%' },
  { title: 'Secondary (X)', place: 'St. Mary’s High School & Jr. College · Maharashtra State Board', date: '2021', note: '65.50%' },
]

export const certs = [
  { title: 'Full Stack Python Programming', by: 'Coders Technology, Navi Mumbai', date: 'Nov 2026 – Present', text: 'In progress, strengthening programming fundamentals, problem-solving and hands-on Python development.' },
  {
    title: 'AI Fluency: Framework and Foundations',
    by: 'Claude Academy',
    date: 'Dec 10, 2026',
    text: 'Completed foundational training in AI fluency, building a framework for understanding and working effectively with AI.',
  },
  {
    title: 'Claude 101',
    by: 'Claude Academy',
    date: 'Dec 10, 2026',
    text: 'Completed an introductory course on Claude, with a foundation for using the assistant in practical tasks and workflows.',
  },
  { title: 'Hewlett Packard Enterprise Software Engineering Job Simulation', by: 'Virtual', date: 'Dec 2026', text: 'Prepared a REST API proposal, built a Java Spring Boot service to handle HTTP requests and JSON data, and practised unit testing.' },
  { title: 'Deloitte Australia Data Analytics Job Simulation (Forage)', by: 'Virtual', date: 'Dec 2026', text: 'Worked through a data-analytics scenario, explored data in Excel and built a Tableau dashboard to communicate findings.' },
  { title: 'Cyber Security Bootcamp', by: 'DSCI, Virtual', date: 'Nov 2026', text: 'Explored cybersecurity fundamentals, security tools, techniques and practical security practices.' },
]
