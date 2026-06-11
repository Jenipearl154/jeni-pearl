import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Research from './components/Research';
import Internships from './components/Internships';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Internships', href: '#internships' },
  { label: 'Contact', href: '#contact' },
];

const heroStats = [
  { value: '9.03', label: 'CGPA' },
  { value: '3+', label: 'Internships' },
  { value: '1', label: 'IEEE Publication' },
  { value: '4', label: 'Core Roles' },
];

const aboutHighlights = [
  'Final Year B.Tech student specializing in Artificial Intelligence and Data Science at National Engineering College.',
  'Builds AI-powered solutions, full-stack web applications, and data-driven systems with a strong interest in Generative AI and Digital Twins.',
  'Completed internships across AI, Web Development, and Data Visualization while contributing to research publications.',
];

const skillGroups = [
  {
    title: 'Programming',
    items: ['Python', 'Java', 'SQL', 'JavaScript'],
  },
  {
    title: 'AI & Data Science',
    items: ['Machine Learning', 'Data Analysis', 'Generative AI', 'Data Science'],
  },
  {
    title: 'Tools',
    items: ['Excel', 'WordPress', 'Git', 'GitHub'],
  },
  {
    title: 'Soft Skills',
    items: ['Communication', 'Leadership', 'Team Management', 'Fast Learning'],
  },
];

const projects = [
  {
    name: 'Self-Adaptive Digital Twin for Heart Health',
    summary:
      'A learning-driven health simulation framework that predicts heart rate behavior from IoT wearable data using ensemble methods.',
    tags: ['Ensemble Learning', 'XGBoost', 'LightGBM', 'Random Forest', 'IoT Wearable Data'],
  },
  {
    name: 'BharathElection - Election Visualization Platform',
    summary:
      'Interactive election analytics dashboard focused on Tamil Nadu with responsive interfaces for data exploration and comparison.',
    tags: ['Interactive Dashboards', 'Tamil Nadu Election Analytics', 'Data Visualization', 'Responsive UI'],
    url: 'https://www.bharathelection.com/',
  },
  {
    name: 'Sportswear E-Commerce Website',
    summary:
      'WordPress-based commerce experience with CMS customization, backend integration, and product management workflows.',
    tags: ['WordPress Development', 'CMS Customization', 'Backend Integration', 'Product Management'],
  },
];

const education = [
  {
    school: 'National Engineering College, Kovilpatti',
    degree: 'B.Tech Artificial Intelligence and Data Science',
    score: 'CGPA: 9.03',
  },
  {
    school: 'St. Thomas Matriculation Higher Secondary School',
    degree: 'Higher Secondary Certificate',
    score: 'HSC Score: 88%',
  },
];

const publication = {
  title: 'Self-Adaptive Digital Twins for Patient Health Dynamics: A Learning-Driven Simulation Framework',
  venue: 'International Conference on Electronics and Sustainable Communication Systems 2025',
  badge: 'IEEE Publication',
  url: 'https://ieeexplore.ieee.org/document/11212621',
};

const internships = [
  {
    company: 'Shanmuga AI Technologies',
    period: 'Nov 2024 - Jan 2025',
    focus: 'AI workflow exposure, applied machine learning, and solution development.',
  },
  {
    company: 'Synnoviq Technologies',
    period: 'Sep 2024 - Feb 2025',
    focus: 'Software development support, data handling, and product-facing implementation work.',
  },
  {
    company: 'Gradious Technologies',
    period: 'Mar 2026',
    focus: 'Practical full-stack and industry project learning.',
  },
];

const certifications = [
  'NPTEL Cloud Computing',
  'NPTEL Business Intelligence & Analytics',
  'NPTEL Internet of Things',
  'NPTEL Industry 4.0',
  'NPTEL Joy of Computing using Python',
  'Infosys Springboard DBMS',
  'ISRO Bharatiya Antariksh Hackathon',
  'DevOps 101',
];

const achievements = [
  'Department Rank Holder',
  '2nd Prize - Yoga Dance Talent Show',
  'IEEE Author',
  'ISTE Club Co-Treasurer',
];

const contact = {
  email: 'jenipearlr@gmail.com',
  phone: '+91 93612 23464',
  linkedin: 'https://www.linkedin.com/in/jeni-pearl-r/',
  github: 'https://github.com/Jenipearl154',
};

const resumeSummary = `Jeni Pearl R
AI & Data Science Student | Full Stack Developer | AI Researcher

Profile
Final Year B.Tech AI & DS student with a CGPA of 9.03. Passionate about Artificial Intelligence, Generative AI, Machine Learning, Data Analytics, and Full Stack Development.

About
I am a Final Year B.Tech student specializing in Artificial Intelligence and Data Science at National Engineering College. I enjoy building AI-powered solutions, full-stack web applications, and data-driven systems. I have completed internships in AI, Web Development, and Data Visualization while contributing to research publications.

Education
National Engineering College, Kovilpatti - B.Tech Artificial Intelligence and Data Science - CGPA 9.03
St. Thomas Matriculation Higher Secondary School - HSC 88%

Projects
- Self-Adaptive Digital Twin for Heart Health
- BharathElection - Election Visualization Platform
- BharathElection - Election Visualization Platform
  Deployed: https://www.bharathelection.com/
- Sportswear E-Commerce Website

Research
IEEE Publication: Self-Adaptive Digital Twins for Patient Health Dynamics: A Learning-Driven Simulation Framework
Conference: International Conference on Electronics and Sustainable Communication Systems 2025

Skills
Python, Java, SQL, JavaScript, Machine Learning, Data Analysis, Generative AI, Data Science, Excel, WordPress, Git, GitHub, Communication, Leadership, Team Management, Fast Learning

Contact
Email: jenipearlr@gmail.com
Phone: +91 93612 23464
LinkedIn: https://www.linkedin.com/in/jeni-pearl-r/
GitHub: https://github.com/Jenipearl154
`;

function downloadResume() {
  const resumeBlob = new Blob([resumeSummary], {
    type: 'text/plain;charset=utf-8',
  });
  const downloadUrl = URL.createObjectURL(resumeBlob);
  const anchorElement = document.createElement('a');
  anchorElement.href = downloadUrl;
  anchorElement.download = 'Jeni_Pearl_R_Resume_Summary.txt';
  anchorElement.click();
  URL.revokeObjectURL(downloadUrl);
}

function App() {
  return (
    <div className="app-shell">
      <Navbar links={navigationLinks} />
      <main>
        <Hero stats={heroStats} onDownloadResume={downloadResume} />
        <About highlights={aboutHighlights} />
        <Education items={education} />
        <Skills groups={skillGroups} />
        <Projects projects={projects} />
        <Research publication={publication} />
        <Internships items={internships} />
        <Certifications items={certifications} />
        <Achievements items={achievements} />
        <Contact contact={contact} />
      </main>
      <footer className="footer">
        <p>Designed for AI, data science, and full-stack roles. Built with React and Vite.</p>
      </footer>
    </div>
  );
}

export default App;
