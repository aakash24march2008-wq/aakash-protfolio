export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'internship', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats = [
  { value: 10, suffix: '+', label: 'Technical Skills' },
  { value: 1, suffix: '', label: 'ML Internship' },
  { value: 5, suffix: '+', label: 'Academic Projects' },
  { value: 100, suffix: '%', label: 'Continuous Learner' },
]

export const aboutHighlights = [
  { icon: 'problem', title: 'Problem Solver', desc: 'Breaking down complex challenges into actionable solutions.' },
  { icon: 'learner', title: 'Fast Learner', desc: 'Quickly adapting to new technologies and frameworks.' },
  { icon: 'team', title: 'Team Collaborator', desc: 'Thriving in collaborative, cross-functional environments.' },
  { icon: 'analytical', title: 'Analytical Thinker', desc: 'Data-driven decision making with logical reasoning.' },
  { icon: 'adaptable', title: 'Adaptable', desc: 'Embracing change and new technologies with ease.' },
]

export const skillCategories = [
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 75 },
      { name: 'C', level: 70 },
    ],
  },
  {
    title: 'Web Development',
    icon: 'web',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
    ],
  },
  {
    title: 'Machine Learning',
    icon: 'ml',
    skills: [
      { name: 'NumPy', level: 85 },
      { name: 'Pandas', level: 88 },
      { name: 'Scikit-learn', level: 82 },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: [{ name: 'MySQL', level: 78 }],
  },
  {
    title: 'Tools',
    icon: 'tools',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
    ],
  },
]

export const dashboardKPIs = [
  { icon: 'skills', label: 'Skills Mastered', value: 15, suffix: '+' },
  { icon: 'projects', label: 'Projects Completed', value: 5, suffix: '+' },
  { icon: 'internship', label: 'Internship Experience', value: 1, suffix: '' },
  { icon: 'cert', label: 'Certifications Earned', value: 4, suffix: '+' },
  { icon: 'github', label: 'GitHub Repos', value: 12, suffix: '+' },
  { icon: 'learning', label: 'Learning Hours', value: 500, suffix: '+' },
]

export const experienceTimeline = [
  {
    title: 'Computer Science Engineering Student',
    org: 'Academic Journey',
    period: 'Present',
    type: 'academic',
    items: ['Pursuing B.Tech in Computer Science Engineering', 'Strong foundation in core CS fundamentals'],
  },
  {
    title: 'Technical Learning',
    org: 'Self-Directed Study',
    period: 'Ongoing',
    type: 'learning',
    items: ['Data Structures & Algorithms', 'Machine Learning', 'Web Development', 'Database Management'],
  },
  {
    title: 'Workshops & Events',
    org: 'Technical Community',
    period: '2024 – 2026',
    type: 'events',
    items: [
      'Participated in ML & AI workshops',
      'Attended coding bootcamps and hackathons',
      'Engaged in tech seminars and webinars',
      'Active in peer learning groups',
    ],
  },
]

export const internship = {
  role: 'Machine Learning Intern',
  company: 'AGH',
  period: '2025',
  responsibilities: [
    'Worked on Machine Learning concepts and workflows',
    'Data preprocessing and feature engineering',
    'Model training and evaluation',
    'Data visualization and analysis',
    'Applied Python libraries: NumPy, Pandas, Scikit-learn',
  ],
  skillsGained: [
    'Machine Learning Fundamentals',
    'Data Analysis',
    'Problem Solving',
    'Critical Thinking',
    'Team Collaboration',
  ],
}

export const projects = [
  {
    name: 'ML Prediction Model',
    description:
      'Built a supervised learning model for predictive analytics using Scikit-learn with data preprocessing pipelines and evaluation metrics.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'NumPy'],
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    name: 'Data Visualization Dashboard',
    description:
      'Interactive dashboard for exploring datasets with charts, filters, and statistical summaries for data-driven insights.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'HTML'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    name: 'Student Management System',
    description:
      'Full-stack web application for managing student records with MySQL backend and responsive frontend interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    name: 'Algorithm Visualizer',
    description:
      'Visual tool demonstrating sorting and searching algorithms with step-by-step animations for educational purposes.',
    tech: ['Java', 'JavaScript', 'HTML', 'CSS'],
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com',
  },
]

export const certifications = [
  {
    name: 'Machine Learning Fundamentals',
    org: 'Online Learning Platform',
    date: 'Jan 2025',
    link: '#',
  },
  {
    name: 'Python for Data Science',
    org: 'Coursera / edX',
    date: 'Nov 2024',
    link: '#',
  },
  {
    name: 'Web Development Bootcamp',
    org: 'Udemy',
    date: 'Aug 2024',
    link: '#',
  },
  {
    name: 'Git & GitHub Essentials',
    org: 'LinkedIn Learning',
    date: 'Jun 2024',
    link: '#',
  },
]

export const contactInfo = {
  email: 'aakash.p@email.com',
  phone: '+91 XXXXX XXXXX',
  linkedin: 'https://linkedin.com/in/aakash-p',
  github: 'https://github.com/aakash-p',
}

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/aakash-p', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/aakash-p', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:aakash.p@email.com', icon: 'email' },
]

export const footerLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
