import {
  CertificationItem,
  CodingProfileItem,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  SeasonItem,
  SkillCategory,
  ViewerProfile,
} from '../types/portfolio';

/**
 * Single Source of Truth for Yanamala Poornitha's Portfolio.
 * Verified against resume(neww)(5).pdf and prompt specifications.
 * Update placeholder URLs (linkedinUrl, profileImageUrl, certificate links) here without touching UI components.
 */
export const PERSONAL_INFO: PersonalInfo = {
  fullName: 'Yanamala Poornitha',
  displayBrand: 'POORNITHA',
  role: 'Aspiring Full-Stack Developer',
  subHeadline: 'Third-Year Computer Science Student at Aditya University • NIT Goa Research Intern',
  university: 'Aditya University',
  academicStatus: 'Third-year CSE student (2024 – 2028)',
  cgpa: '8.61 / 10',
  location: 'Surampalem / Nellore, Andhra Pradesh, India',
  email: 'ypoornitha@gmail.com',
  phone: '+91 6309542709',
  githubUrl: 'https://github.com/Poornitha2023',
  githubUsername: 'Poornitha2023',
  // Placeholder: Add your exact LinkedIn profile URL below when ready
  linkedinUrl: 'https://www.linkedin.com/in/poornitha-yanamala/',
  leetcodeUrl: 'https://leetcode.com/u/Poornitha2023/',
  codolioUrl: 'https://codolio.com/profile/Poornitha_reddy',
  // AI-relit dark-studio portrait saved at public/profile-cinematic.jpg
  profileImageUrl: '/profile-cinematic.jpg',
  resumePdfPath: '/Poornitha_Yanamala_Resume.pdf',
  resumeDownloadName: 'Poornitha_Yanamala_Resume.pdf',
  objective:
    'Third-year Computer Science student with a strong foundation in Data Structures, Algorithms, and web development (HTML, CSS, JavaScript), seeking a Software Engineer Intern role to build web applications and grow under an experienced engineering team.',
  professionalGoal:
    'Become a skilled software developer and build practical, scalable applications.',
  interests: [
    'Full-Stack Development',
    'Data Structures and Algorithms',
    'Machine Learning',
    'Artificial Intelligence',
    'Software Engineering',
    'Problem Solving',
  ],
  aboutParagraphs: [
    'Computer Science undergraduate at **Aditya University**, seeking opportunities as a **Software Engineering Intern** to apply my technical knowledge and build impactful software solutions.',
    'Strong foundation in **Data Structures, Algorithms, Object-Oriented Programming, DBMS, and Web Development**, with hands-on experience in **C, C++, Java, Python, and JavaScript**.',
    'Experienced in developing practical applications, including **full-stack web platforms, Java-based desktop applications, and machine learning solutions**. Worked with technologies such as **React, Java Swing, JDBC, MySQL, and REST APIs**, focusing on modular design, efficient functionality, and maintainable code.',
    'Completed a research internship at **NIT Goa**, where I developed a Sleep Quality Prediction System using ensemble machine learning techniques and contributed to a research paper on wearable-based sleep quality prediction.',
    'An active problem solver with **450+ LeetCode problems and 400+ CodeChef problems solved**, demonstrating analytical thinking, consistency, and a passion for continuous learning.',
  ],
};

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: 'recruiter',
    name: 'Recruiter',
    tagline: 'Hiring & Evaluation View',
    description:
      'Prioritizes verified Resume Preview, NIT Goa Research Internship, Education, Certifications, and Top Projects.',
    accentColor: 'blue',
    badge: 'Fast-Track Overview',
    sectionOrder: [
      'resume',
      'experience',
      'projects',
      'skills',
      'certifications',
      'about',
      'journey',
      'contact',
    ],
  },
  {
    id: 'developer',
    name: 'Developer',
    tagline: 'Engineering & Code View',
    description:
      'Leads with Original Builds, Technical Stack, and Competitive Coding Profiles.',
    accentColor: 'orange',
    badge: 'Tech Deep-Dive',
    sectionOrder: [
      'projects',
      'skills',
      'certifications',
      'experience',
      'journey',
      'about',
      'resume',
      'contact',
    ],
  },
  {
    id: 'explorer',
    name: 'Explore My Journey',
    tagline: 'Full Cinematic Series',
    description:
      'Follows the complete 4-season story from fundamentals and full-stack builds to NIT Goa research and professional growth.',
    accentColor: 'red',
    badge: 'Series Order',
    sectionOrder: [
      'about',
      'journey',
      'projects',
      'experience',
      'skills',
      'certifications',
      'resume',
      'contact',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sleep-quality-ensemble',
    title: 'Ensemble Learning for Wearable Sleep Quality Prediction',
    shortTitle: 'Sleep Quality ML',
    date: 'May 2026',
    category: 'AI / ML',
    seriesTag: 'RESEARCH ORIGINAL • NIT GOA',
    featured: true,
    tagline:
      'Ensemble machine learning pipeline combining Random Forest, XGBoost, and Gradient Boosting via majority voting.',
    description:
      'Built a machine learning system to predict sleep quality from wearable sensor data, combining Random Forest, XGBoost, and Gradient Boosting through majority voting for improved accuracy, using features such as daily steps, heart rate, active minutes, and sleep duration.',
    highlights: [
      'Preprocessed wearable sensor signals and engineered physiological & activity features on the QUEST dataset.',
      'Evaluated Random Forest, XGBoost, and Gradient Boosting individually and combined predictions via majority voting.',
      'Authored a research paper titled "Ensemble Learning for Wearable Sleep Quality Prediction Systems" documenting methodology, experiments, and results.',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'Random Forest',
      'XGBoost',
      'Gradient Boosting',
      'Majority Voting',
    ],
    githubUrl: 'https://github.com/Poornitha2023',
    artworkTheme: 'sleep-ml',
  },
  {
    id: 'trusthire-ai',
    title: 'TrustHire_AI',
    shortTitle: 'TrustHire_AI',
    date: 'April 2026',
    category: 'AI / ML',
    seriesTag: 'FEATURED ORIGINAL',
    featured: true,
    tagline:
      'AI-driven hiring platform automating resume screening, intelligent job matching, and candidate shortlisting.',
    description:
      'Created an AI-driven hiring platform to automate resume screening and candidate shortlisting, implementing intelligent job matching and candidate analysis to support faster, more accurate recruitment decisions.',
    highlights: [
      'Automates resume screening workflows to reduce manual candidate triage.',
      'Implements intelligent job-to-candidate matching and structured candidate analysis.',
      'Designed to support faster, more consistent recruitment decisions.',
    ],
    technologies: ['AI Screening', 'Candidate Analysis', 'Job Matching', 'Full-Stack Web'],
    githubUrl: 'https://github.com/sarvasuddisreevalli/TrustHire_AI',
    artworkTheme: 'trusthire',
  },
  {
    id: 'smart-classroom-scheduler',
    title: 'Smart Classroom Scheduler with Conflict Detection',
    shortTitle: 'Smart Classroom Scheduler',
    date: 'February 2026',
    category: 'Full-Stack',
    seriesTag: 'FULL-STACK ORIGINAL',
    featured: true,
    tagline:
      'Constraint-based academic timetable automation preventing faculty, classroom, and subject scheduling conflicts.',
    description:
      'Developed a full-stack web application to automate academic timetable generation with real-time conflict detection, implementing constraint-based scheduling to prevent faculty, classroom, and subject scheduling conflicts.',
    highlights: [
      'Automates academic timetable generation across faculties, classrooms, and subjects.',
      'Performs real-time conflict detection using constraint-based scheduling checks.',
      'Built with a modern MERN architecture for responsive schedule management.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/Poornitha2023/Smart-classroom-scheduler-with-conflict-detection-project',
    artworkTheme: 'classroom',
  },
  {
    id: 'alphaminds-library',
    title: 'AlphaMinds Library Management System',
    shortTitle: 'AlphaMinds Library',
    date: 'March 2026',
    category: 'Full-Stack',
    seriesTag: 'DESKTOP APPLICATION',
    tagline:
      'Full-stack Java desktop application for book and user management, issue/return flows, and inventory tracking.',
    description:
      'Built a full-stack desktop application using Java, MySQL, JDBC, and Java Swing for book and user management, including search, issue, return, and inventory tracking through a user-friendly interface.',
    highlights: [
      'Supports real-time book search, member management, and issue/return workflows.',
      'Persists inventory and transaction records reliably in MySQL via JDBC.',
      'Clean desktop UI built with Java Swing for library operators.',
    ],
    technologies: ['Core Java', 'Java Swing', 'JDBC', 'MySQL'],
    githubUrl: 'https://github.com/Poornitha2023/Library-Management-System',
    artworkTheme: 'library',
  },
  {
    id: 'segmentiq',
    title: 'SegmentIQ',
    shortTitle: 'SegmentIQ',
    date: '2026',
    category: 'Full-Stack',
    seriesTag: 'ANALYTICS DASHBOARD',
    tagline:
      'Customer segmentation and clustering dashboard powered by Next.js and MongoDB.',
    description:
      'Customer segmentation and clustering dashboard designed to organize customer cohorts and surface actionable audience segments through an interactive Next.js interface backed by MongoDB.',
    highlights: [
      'Interactive dashboard architecture for exploring customer segments and clusters.',
      'Built with Next.js for structured data views and MongoDB for flexible cohort storage.',
    ],
    technologies: ['Next.js', 'MongoDB', 'Clustering Concepts'],
    githubUrl: 'https://github.com/Poornitha2023',
    artworkTheme: 'segmentiq',
  },
  {
    id: 'smart-healthcare-iot',
    title: 'Smart Healthcare Using IoT',
    shortTitle: 'Smart Healthcare IoT',
    date: 'Academic Project',
    category: 'Systems & IoT',
    seriesTag: 'IOT CONCEPT SYSTEM',
    tagline:
      'Healthcare monitoring system exploring sensor-based patient telemetry and monitoring concepts.',
    description:
      'Healthcare monitoring system built around sensor-based monitoring concepts to observe vital health indicators and organize patient monitoring workflows.',
    highlights: [
      'Explores sensor-driven health telemetry capture and monitoring architecture.',
      'Focuses on practical patient health observation concepts.',
    ],
    technologies: ['IoT Concepts', 'Sensor Monitoring', 'Healthcare Systems'],
    githubUrl: 'https://github.com/Poornitha2023',
    artworkTheme: 'iot-health',
  },
  {
    id: 'ss-spark',
    title: 'SS-SPARK',
    shortTitle: 'SS-SPARK',
    date: 'Collaborative Repo',
    category: 'Full-Stack',
    seriesTag: 'GITHUB COLLABORATION',
    tagline:
      'Collaborative software engineering project built with structured Git workflows.',
    description:
      'Collaborative engineering repository available on GitHub at Sai-Reddy-026/SS-SPARK, showcasing modular software development and team code integration.',
    highlights: [
      'Direct open-source repository collaboration accessible on GitHub.',
    ],
    technologies: ['Git', 'GitHub', 'Software Engineering'],
    githubUrl: 'https://github.com/Sai-Reddy-026/SS-SPARK',
    artworkTheme: 'spark',
  },
];

export const SEASONS: SeasonItem[] = [
  {
    seasonNumber: 1,
    title: 'Season 1: Foundation',
    subtitle: 'Academic Excellence, Core Languages & Algorithmic Thinking',
    timeframe: '2021 – 2025',
    accent: 'blue',
    episodes: [
      {
        number: 1,
        title: 'Ep 1: Scholastic Groundwork',
        duration: '2021 – 2024',
        summary:
          'Completed 10th Standard at Ratnam High School (93%) and Intermediate at Narayana Junior College, Nellore (94.9%), establishing analytical discipline for Computer Science.',
        tags: ['Ratnam High School 93%', 'Narayana Jr. College 94.9%'],
      },
      {
        number: 2,
        title: 'Ep 2: Programming Fundamentals',
        duration: 'Core Languages',
        summary:
          'Built multi-language fluency across C, C++, Java, and Python (Basics), writing structured programs and mastering memory, OOP, and control-flow fundamentals.',
        tags: ['C', 'C++', 'Java', 'Python (Basics)'],
      },
      {
        number: 3,
        title: 'Ep 3: Data Structures & Algorithms',
        duration: 'DSA Mastery',
        summary:
          'Strengthened algorithmic problem solving across arrays, trees, graphs, recursion, and dynamic programming—building the foundation for competitive coding and technical interviews.',
        tags: ['DSA', 'Problem Solving', 'Algorithmic Logic'],
      },
    ],
  },
  {
    seasonNumber: 2,
    title: 'Season 2: Development',
    subtitle: 'Full-Stack Web Engineering, Databases & Applied Builds',
    timeframe: '2025 – Apr 2026',
    accent: 'orange',
    episodes: [
      {
        number: 1,
        title: 'Ep 1: Full-Stack Web Foundations',
        duration: 'Frontend & Backend',
        summary:
          'Transitioned from HTML, CSS, and JavaScript into building component-driven interfaces with React & Next.js and RESTful backends using Node.js and Express.js.',
        tags: ['HTML/CSS/JS', 'React', 'Next.js', 'Node.js', 'Express.js'],
      },
      {
        number: 2,
        title: 'Ep 2: Database Management Systems',
        duration: 'SQL & NoSQL',
        summary:
          'Applied DBMS fundamentals across relational schemas in MySQL (with Java JDBC) and document databases in MongoDB for web and desktop applications.',
        tags: ['DBMS Fundamentals', 'MySQL', 'JDBC', 'MongoDB'],
      },
      {
        number: 3,
        title: 'Ep 3: Academic & Original Projects',
        duration: 'Feb – Apr 2026',
        summary:
          'Shipped Smart Classroom Scheduler with Conflict Detection, AlphaMinds Library Management System, SegmentIQ, TrustHire_AI, and Smart Healthcare Using IoT.',
        tags: ['Smart Scheduler', 'Library System', 'TrustHire_AI', 'SegmentIQ'],
      },
    ],
  },
  {
    seasonNumber: 3,
    title: 'Season 3: Research & Internship',
    subtitle: 'NIT Goa Summer Research — Soft Computing & Machine Learning',
    timeframe: 'May 2026 – June 2026',
    accent: 'red',
    episodes: [
      {
        number: 1,
        title: 'Ep 1: Entering NIT Goa Research Lab',
        duration: 'Research Internship',
        summary:
          'Selected for a Research Internship at the National Institute of Technology (NIT) Goa, focusing on Soft Computing and Machine Learning methodologies.',
        tags: ['NIT Goa', 'Research Internship', 'Soft Computing'],
      },
      {
        number: 2,
        title: 'Ep 2: QUEST Dataset & Feature Engineering',
        duration: 'Data Pipeline',
        summary:
          'Conducted data preprocessing, feature engineering (daily steps, heart rate, active minutes, sleep duration), and model evaluation on wearable sensor data.',
        tags: ['QUEST Dataset', 'Feature Engineering', 'Wearable Sensors'],
      },
      {
        number: 3,
        title: 'Ep 3: Ensemble Sleep Quality Paper',
        duration: 'Publication',
        summary:
          'Combined Random Forest, XGBoost, and Gradient Boosting via majority voting and authored "Ensemble Learning for Wearable Sleep Quality Prediction Systems."',
        tags: ['Random Forest', 'XGBoost', 'Gradient Boosting', 'Research Paper'],
      },
    ],
  },
  {
    seasonNumber: 4,
    title: 'Season 4: Professional Growth',
    subtitle: 'Competitive Coding, Certifications & Engineering Readiness',
    timeframe: 'Ongoing (2026 – 2028)',
    accent: 'blue',
    episodes: [
      {
        number: 1,
        title: 'Ep 1: Competitive Programming Grind',
        duration: '1100+ Problems',
        summary:
          'Solved 600+ problems on LeetCode, 450+ problems on CodeChef (2★), and earned multiple HackerRank Problem Solving stars across C, Java, Python, C++, and SQL.',
        tags: ['LeetCode 600+', 'CodeChef 450+', 'HackerRank Stars'],
      },
      {
        number: 2,
        title: 'Ep 2: Verified Technical Certifications',
        duration: '5+ Credentials',
        summary:
          'Completed Oracle Certified Foundations Associate, Microsoft Excel Expert, Microsoft Power Platform Fundamentals, HackerRank C (Basic), and Career Essentials in Generative AI.',
        tags: ['Oracle', 'Microsoft', 'LinkedIn AI', 'HackerRank'],
      },
      {
        number: 3,
        title: 'Ep 3: Hackathons & Internships Ahead',
        duration: 'Next Chapter',
        summary:
          'Pursuing Red Hat, Technical Hub, and Anthropic learning programs alongside hackathons while preparing for Software Engineer Internships.',
        tags: ['Hackathons', 'SWE Intern Prep', 'Scalable Apps'],
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used for DSA, systems logic, and academic engineering.',
    accent: 'blue',
    items: [
      { name: 'C', iconKey: 'terminal' },
      { name: 'C++', iconKey: 'cpu' },
      { name: 'Java', iconKey: 'coffee' },
      { name: 'Python', note: 'Basics / ML Scripting', iconKey: 'code' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building responsive, interactive web interfaces and dashboards.',
    accent: 'orange',
    items: [
      { name: 'HTML', iconKey: 'layout' },
      { name: 'CSS', iconKey: 'palette' },
      { name: 'JavaScript', iconKey: 'sparkles' },
      { name: 'React', iconKey: 'atom' },
      { name: 'Next.js', iconKey: 'globe' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side APIs, conflict detection logic, and application routing.',
    accent: 'red',
    items: [
      { name: 'Node.js', iconKey: 'server' },
      { name: 'Express.js', iconKey: 'workflow' },
      { name: 'JDBC & Java Swing', note: 'Desktop Full-Stack', iconKey: 'layers' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and NoSQL data modeling backed by DBMS fundamentals.',
    accent: 'blue',
    items: [
      { name: 'MySQL', iconKey: 'database' },
      { name: 'MongoDB', iconKey: 'harddrive' },
      { name: 'DBMS Fundamentals', note: 'Resume Verified', iconKey: 'table' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Version control, analytics, and everyday development tooling.',
    accent: 'orange',
    items: [
      { name: 'Git', iconKey: 'gitbranch' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'code2' },
      { name: 'Power BI', iconKey: 'barchart' },
      { name: 'Microsoft Excel', iconKey: 'spreadsheet' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Research-focused modeling, evaluation, and ensemble techniques.',
    accent: 'red',
    items: [
      { name: 'Scikit-learn', iconKey: 'brain' },
      { name: 'Model Evaluation', iconKey: 'gauge' },
      { name: 'Ensemble Learning', note: 'RF, XGBoost, GB', iconKey: 'network' },
    ],
  },
];

export const SOFT_SKILLS: string[] = [
  'Communication',
  'Leadership',
  'Teamwork',
  'Time Management',
  'Problem Solving',
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'aditya-university',
    degree: 'Bachelor of Computer Science',
    milestoneTitle: 'B.Tech in Computer Science & Engineering',
    institution: 'Aditya University',
    location: 'Surampalem, AP, India',
    period: '2024 – 2028',
    scoreLabel: 'CGPA',
    scoreValue: '8.61 / 10',
    status: 'Third-Year CSE Student',
    stream: 'B.Tech CSE • Undergraduate',
    coordinates: '17.0894° N, 82.0668° E',
    documentId: 'YP-ACAD-03',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Web Development & Machine Learning',
    ],
    accomplishments: [
      'Maintaining an 8.61 / 10 CGPA in B.Tech Computer Science & Engineering (2024 – 2028).',
      'Built full-stack web platforms, Java Swing & JDBC desktop apps, and ensemble machine learning systems.',
      'Completed a Summer Research Internship at NIT Goa (May – June 2026) and co-authored a wearable sleep quality research paper.',
      'Solved 450+ LeetCode problems and 400+ CodeChef problems while earning Oracle, Microsoft, and HackerRank certifications.',
    ],
  },
  {
    id: 'narayana-junior',
    degree: 'Intermediate',
    milestoneTitle: 'Class XII (Intermediate)',
    institution: 'Narayana Junior College',
    location: 'Nellore, AP, India',
    period: '2022 – 2024',
    scoreLabel: 'Percentage',
    scoreValue: '94.9%',
    stream: 'Higher Secondary (Class XII)',
    coordinates: '14.4426° N, 79.9865° E',
    documentId: 'YP-ACAD-02',
    coursework: [
      'Mathematics & Quantitative Logic',
      'Physics & Analytical Modeling',
      'Chemistry',
      'Problem Solving & Exam Discipline',
    ],
    accomplishments: [
      'Scored 94.9% aggregate in Intermediate Board examinations (2022 – 2024) in Nellore, AP.',
      'Built strong quantitative, mathematical, and analytical reasoning foundations.',
      'Prepared the core problem-solving base for Computer Science engineering.',
    ],
  },
  {
    id: 'ratnam-high',
    degree: '10th Standard',
    milestoneTitle: 'Class X (10th Standard)',
    institution: 'Ratnam High School',
    location: 'Nellore, AP, India',
    period: '2021 – 2022',
    scoreLabel: 'Percentage',
    scoreValue: '93%',
    stream: 'Secondary School Certificate (Class X)',
    coordinates: '14.4426° N, 79.9865° E',
    documentId: 'YP-ACAD-01',
    coursework: [
      'Mathematics & Logical Reasoning',
      'General Science & Computing Basics',
      'English & Communication',
      'Foundational Analytical Skills',
    ],
    accomplishments: [
      'Scored 93% aggregate in 10th Standard board examinations (2021 – 2022) in Nellore, AP.',
      'Established consistent academic discipline and early problem-solving curiosity.',
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'nit-goa-intern',
    role: 'Research Intern — Soft Computing & Machine Learning',
    employmentType: 'Research Internship',
    organization: 'National Institute of Technology (NIT) Goa',
    location: 'Goa, India',
    period: 'May 2026 – June 2026',
    focusAreas: ['Soft Computing', 'Machine Learning', 'Wearable Sensor Analytics'],
    bullets: [
      'Developed a Sleep Quality Prediction System using ensemble machine learning models (Random Forest, XGBoost, and Gradient Boosting) on wearable sensor data.',
      'Conducted data preprocessing, feature engineering, model training, and performance evaluation using the QUEST dataset.',
      'Authored a research paper titled "Ensemble Learning for Wearable Sleep Quality Prediction Systems," documenting the methodology, experiments, and results.',
    ],
    paperTitle: 'Ensemble Learning for Wearable Sleep Quality Prediction Systems',
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    platform: 'LeetCode',
    headline: '600+ Problems Solved',
    details: 'Data Structures, Algorithms & interview problem solving.',
    accent: 'orange',
    profileUrl: 'https://leetcode.com/u/Poornitha2023/',
  },
  {
    platform: 'CodeChef',
    headline: '2★ • 450+ Problems',
    details: 'Competitive contests and timed algorithmic practice.',
    accent: 'blue',
    profileUrl: 'https://www.codechef.com/users/poornitha500',
  },
  {
    platform: 'HackerRank',
    headline: 'Multi-Language Stars',
    details: 'C (3★) • Python (3★) • Java (3★) • C++ (2★) • SQL (2★)',
    accent: 'red',
    profileUrl: 'https://www.hackerrank.com/profile/ypoornitha',
  },
  {
    platform: 'Codeforces',
    headline: 'Competitive Contests',
    details: 'Rated algorithmic rounds and fast problem solving.',
    accent: 'blue',
    profileUrl: 'https://codeforces.com/profile/ypoornitha',
  },
  {
    platform: 'CSES',
    headline: 'CSES Problem Set',
    details: 'Classic algorithms, graphs, trees, and DP practice.',
    accent: 'orange',
    profileUrl: 'https://cses.fi/user/404907',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-foundations',
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle',
    description:
      'Verified foundational certification covering core database and cloud/platform concepts.',
    status: 'Verified Completed',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'genai-microsoft-linkedin',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    description:
      'Completed learning path by Microsoft and LinkedIn focused on Generative AI concepts and applications.',
    status: 'Verified Completed',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'hackerrank-c-basic',
    title: 'HackerRank Problem Solving (Basic) — C Programming',
    issuer: 'HackerRank',
    description:
      'Demonstrates strong logical thinking and algorithmic problem-solving skills in C programming.',
    status: 'Verified Completed',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'ms-power-platform',
    title: 'Microsoft Power Platform Fundamentals',
    issuer: 'Microsoft',
    description:
      'Certified with practical exposure to Power BI, data visualization, and automation tools.',
    status: 'Verified Completed',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'ms-excel-expert',
    title: 'Microsoft Excel Expert',
    issuer: 'Microsoft',
    description:
      'Certified, showcasing advanced proficiency in data analysis, formulas, and productivity tools.',
    status: 'Verified Completed',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'redhat-program',
    title: 'Red Hat Certification Track',
    issuer: 'Red Hat',
    description:
      'Hands-on enterprise Linux fundamentals and cloud-native engineering certification track.',
    status: 'Learning Program / Pending Verification',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'technical-hub-program',
    title: 'Technical Hub Learning Program',
    issuer: 'Technical Hub',
    description:
      'Intensive technical training and competitive coding readiness program.',
    status: 'Learning Program / Pending Verification',
    imageUrl: '',
    credentialUrl: '',
  },
  {
    id: 'anthropic-program',
    title: 'Anthropic Learning Program',
    issuer: 'Anthropic',
    description:
      'AI engineering, prompt design, and responsible LLM developer learning path.',
    status: 'Learning Program / Pending Verification',
    imageUrl: '',
    credentialUrl: '',
  },
];
