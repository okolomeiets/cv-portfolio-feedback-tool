export const cvData = {
  personalInfo: {
    fullName: 'Claudette Lening',
    organizationName: 'CareerOS Academy',
    location: 'Barcelona, Spain',
    email: 'claudette.lening@cosacademy.edu',
    phone: '+34 612 345 678',
    linkedin: 'https://linkedin.com/in/claudette-lening',
  },

  experience: [
    {
      period: { from: '10.24', to: '02.25' },
      company: 'CyberFort Solutions',
      location: 'Barcelona, Spain',
      position: 'Project Coordinator',
      responsibilities: [
        'Oversaw scheduling, documentation, and progress tracking for internal IT infrastructure upgrades.',
        'Worked alongside security analysts to identify workflow bottlenecks and recommend process improvements.',
        'Assisted in communication between vendors and reviewed contracts for third-party software providers.',
      ],
    },
    {
      period: { from: '05.24', to: '08.24' },
      company: 'BrightWave Digital',
      location: 'Barcelona, Spain',
      position: 'Summer Project Management Intern',
      responsibilities: [
        'Coordinated deadlines and deliverables for a cross-functional team handling client advertising campaigns.',
        'Curated internal status reports summarizing campaign metrics, budget usage, and upcoming project milestones.',
        'Developed foundational practices in agile project management tools and team collaboration platforms.',
      ],
    },
    {
      period: { from: '06.23', to: '08.23' },
      company: 'DeltaNova Technologies',
      location: 'Madrid, Spain',
      position: 'Summer Business Operations Intern',
      responsibilities: [
        'Streamlined project documentation and meeting records to support efficient product launch execution.',
        'Engaged in client update calls, providing project status recaps and next-step outlines.',
        'Prepared post-project reviews that uncovered a 15% increase in team efficiency opportunities and documented best practices.',
      ],
    },
  ],

  education: [
    {
      period: { from: '09.23', to: '05.24' },
      institution: 'CareerOS Academy',
      location: 'Barcelona, Spain',
      degree: 'MSc in Project Management',
      details: [
        'Coursework focused on Agile methodologies, risk management, and stakeholder analysis; led a capstone project simulating a cross-functional product launch.',
      ],
    },
    {
      period: { from: '09.19', to: '05.22' },
      institution: 'CareerOS Academy',
      location: 'Barcelona, Spain',
      degree: 'BA in Business Administration',
      details: [
        'Completed coursework in corporate finance, marketing strategy, and organizational behavior; collaborated on a consulting project for a local startup to optimize operations.',
      ],
    },
  ],

  extracurricular: [
    {
      period: { from: '09.20', to: '05.21' },
      title: 'President of the Data Analytics Club',
      organization: 'CareerOS Academy',
    },
  ],

  skills: {
    languages: [
      { language: 'Spanish', level: 'Native' },
      { language: 'English', level: 'Fluent' },
      { language: 'Italian', level: 'Intermediate' },
    ],
    additionalSkills: [
      'NIST Cybersecurity Framework',
      'Microsoft Office',
      'Kali Linux',
      'Incident Response Planning',
      'Firewall Configuration',
      'AWS Security',
      'AES Encryption',
    ],
  },
};
