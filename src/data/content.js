/**
 * Single source of truth for portfolio content.
 * Replace the placeholder image and email paths with your own when ready.
 */

export const IDENTITY = {
  name: 'V Vamshidar Reddy',
  greeting: "Hello, I'm V Vamshidar Reddy",
  subtitle:
    'First-Year B.Tech Student | Programmer | Aspiring HFT Developer | Technology Enthusiast',
  eyebrow: 'FIRST-YEAR B.TECH · KL UNIVERSITY',
  email: 'your.email@example.com', // Replace with your real email address
  profileImage: './images/profile-placeholder.svg', // Replace with your actual photograph (not yet provided)
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hobbies', href: '#hobbies' },
]

export const EDUCATION = [
  {
    id: 'alphonsus',
    institution: 'St. Alphonsus High School',
    qualification: '10th',
    status: 'Completed',
    logo: './images/edu-st-alphonsus.png',
  },
  {
    id: 'sri-chaitanya',
    institution: 'Sri Chaitanya Junior College',
    qualification: 'Intermediate (11th and 12th)',
    status: 'Completed',
    logo: './images/edu-sri-chaitanya.jpg',
  },
  {
    id: 'kl-university',
    institution: 'KL University',
    qualification: 'B.Tech · First Year',
    status: 'Currently Pursuing',
    logo: './images/edu-kl-university.png',
  },
]

/**
 * Skill status labels are qualitative and honest — no invented percentages or
 * expertise claims. The animated accent line is a decorative reveal cue.
 */
export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'Java', image: './images/skill-java.png', status: 'Background', note: 'Foundational programming experience' },
      { name: 'Python', image: './images/skill-python.jpg', status: 'Expanding', note: 'Learning and building with it' },
      { name: 'JavaScript', image: './images/skill-javascript.jpg', status: 'Exploring', note: 'Interactive web development' },
    ],
  },
  {
    title: 'Web Development',
    icon: 'layout',
    skills: [
      { name: 'HTML', image: './images/skill-html-css.jpg', status: 'Working', note: 'Semantic page structure' },
      { name: 'CSS', image: './images/skill-html-css.jpg', status: 'Working', note: 'Responsive, polished interfaces' },
    ],
  },
  {
    title: 'Computer Science',
    icon: 'cpu',
    skills: [
      {
        name: 'Data Structures and Algorithms (DSA)',
        image: './images/skill-dsa.png',
        status: 'Building',
        note: 'Problem-solving fundamentals',
      },
    ],
  },
  {
    title: 'Finance and Trading',
    icon: 'trend',
    skills: [
      {
        name: 'High-Frequency Trading (HFT)',
        image: './images/skill-hft.jpg',
        status: 'Focus Area',
        note: 'Studying markets, speed and quantitative ideas',
      },
    ],
  },
]

/**
 * Project cards use the exact GitHub repository names. Repository names and live
 * URLs are taken directly from your repositories — nothing is invented.
 * Only repositories with a verified, working live deployment get a live link.
 * `smart-ai-attendance-iot` exists on GitHub but has no live deployment, so it is
 * identified honestly rather than linked to a non-existent site.
 */
export const PROJECTS = [
  {
    name: 'formula1-dashboard',
    buttonLabel: 'Major Project 1',
    image: './images/project-formula1.jpg',
    liveUrl: 'https://vamshidar-17-reddy.github.io/formula1-dashboard/',
    live: true,
    description:
      'A premium Formula 1 racing analytics dashboard with live championship standings, race calendar, driver and constructor profiles, and telemetry-driven timing insights.',
  },
  {
    name: 'PREDICTING-THE-STOCK-MARKET-AND-CLASSIFICATION-SYSTEM',
    buttonLabel: 'Major Project 2',
    image: './images/project-vss.jpg',
    liveUrl:
      'https://vamshidar-17-reddy.github.io/PREDICTING-THE-STOCK-MARKET-AND-CLASSIFICATION-SYSTEM/',
    live: true,
    description:
      'A quantitative market intelligence dashboard for multi-horizon volatility forecasting and risk classification, built with interactive charts and historical market data.',
  },
  {
    name: 'smart-ai-attendance-iot',
    buttonLabel: 'Major Project 3',
    image: null,
    liveUrl: null,
    live: false,
    description:
      'A Smart AI IoT dashboard for classroom attendance and mobile-phone detection using camera-based computer vision.',
  },
]

export const HOBBIES = [
  { title: 'Playing Cricket', icon: 'cricket', caption: 'On the field, enjoying the game' },
  {
    title: 'Trading and Financial Markets',
    icon: 'markets',
    caption: 'Studying price action and market dynamics',
  },
  { title: 'Reading Novels', icon: 'book', caption: 'Getting lost in a good story' },
  { title: 'Watching Formula 1', icon: 'flag', caption: 'Speed, strategy and engineering' },
  { title: 'Watching Cricket', icon: 'trophy', caption: 'Following matches and memorable finishes' },
  { title: 'Watching Football', icon: 'ball', caption: 'The rhythm and drama of the game' },
  { title: 'Watching Badminton', icon: 'shuttle', caption: 'Fast rallies and sharp reflexes' },
]
