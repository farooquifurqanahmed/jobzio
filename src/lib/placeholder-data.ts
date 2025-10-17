
import type { Job, Freelancer, Conversation, Message } from './types';

export const allJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    companyName: 'Innovate Inc.',
    companyLogoId: 'company1',
    location: 'Remote',
    salary: '$120,000 - $150,000',
    type: 'Full-time',
    description: 'We are looking for a skilled Senior Frontend Developer to join our team. You will be responsible for building the next generation of our user interface, working with modern technologies like React and TypeScript.',
    requirements: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', '5+ years of experience'],
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    companyName: 'Creative Solutions',
    companyLogoId: 'company2',
    location: 'New York, NY',
    salary: '$90,000 - $110,000',
    type: 'Full-time',
    description: 'Creative Solutions is seeking a talented UI/UX Designer to create amazing user experiences. The ideal candidate should have an eye for clean and artful design, possess superior UI/UX skills and be able to translate high-level requirements into interaction flows and artifacts.',
    requirements: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', '3+ years of experience'],
  },
  {
    id: '3',
    title: 'Licensed Electrician',
    companyName: 'Bright Spark Electrical',
    companyLogoId: 'company3',
    location: 'Austin, TX',
    salary: '$45 - $60 / hour',
    type: 'Contract',
    description: 'Seeking a certified and experienced electrician for residential and commercial projects in the Austin area. Must be reliable and adhere to safety standards.',
    requirements: ['Journeyman License', 'NEC Knowledge', 'Wiring', 'Troubleshooting', '5+ years experience'],
  },
  {
    id: '4',
    title: 'Digital Marketing Manager',
    companyName: 'MarketBoost',
    companyLogoId: 'company4',
    location: 'Remote',
    salary: '$100,000 - $130,000',
    type: 'Full-time',
    description: 'Join our marketing team to lead our digital marketing strategies. You will be responsible for SEO, SEM, social media, and email marketing campaigns to drive growth and brand awareness.',
    requirements: ['SEO', 'SEM', 'Google Analytics', 'Content Marketing', '4+ years of experience'],
  },
    {
    id: '5',
    title: 'Master Plumber',
    companyName: 'Pro-Flow Plumbing',
    companyLogoId: 'company1',
    location: 'Chicago, IL',
    salary: '$50 - $70 / hour',
    type: 'Full-time',
    description: 'Established plumbing company looking for a Master Plumber to lead our service team. Handle complex installations, repairs, and mentor junior plumbers.',
    requirements: ['Master Plumber License', 'Pipe Fitting', 'Water Heaters', 'Drainage Systems', 'Supervisory Experience'],
  },
  {
    id: '6',
    title: 'Mobile App Developer (React Native)',
    companyName: 'Creative Solutions',
    companyLogoId: 'company2',
    location: 'Remote',
    salary: '$110,000 - $140,000',
    type: 'Full-time',
    description: 'Develop and maintain high-quality mobile applications for both iOS and Android using React Native. Collaborate with a team of developers and designers to build features for our flagship product.',
    requirements: ['React Native', 'JavaScript/TypeScript', 'Redux', 'REST APIs', '3+ years of mobile development'],
  },
  {
    id: '7',
    title: 'Handyman & General Repair',
    companyName: 'Fixit-Fast Services',
    companyLogoId: 'company4',
    location: 'Miami, FL',
    salary: '$25 - $40 / hour',
    type: 'Part-time',
    description: 'We need a versatile and skilled handyman for various repair and maintenance tasks including painting, drywall repair, and minor carpentry. Flexible hours.',
    requirements: ['General Repair Skills', 'Painting', 'Drywall', 'Own Tools', 'Good Communication'],
  },
  {
    id: '8',
    title: 'Backend Go Developer',
    companyName: 'DataStream LLC',
    companyLogoId: 'company3',
    location: 'Remote',
    salary: '$60 - $80 / hour',
    type: 'Contract',
    description: 'We need an experienced Backend Developer proficient in Go to help build and scale our data processing pipelines. This is a 6-month contract with a possibility of extension.',
    requirements: ['Go (Golang)', 'PostgreSQL', 'Docker', 'Kubernetes', 'Microservices'],
  }
];

export const allFreelancers: Freelancer[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatarId: 'freelancer1',
    tagline: 'Expert Full-Stack Developer | React, Node.js, AWS',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Next.js'],
    rate: '$95/hr',
    rating: 4.9,
    reviews: 82,
    location: 'Austin, TX',
    profileSummary: 'A seasoned full-stack developer with over 8 years of experience in building scalable web applications. Passionate about clean code and user-centric design.',
    experience: [
      { title: 'Senior Software Engineer', company: 'TechCorp', duration: '2018 - Present' },
      { title: 'Web Developer', company: 'WebSolutions', duration: '2015 - 2018' }
    ],
    portfolio: [
      { id: 'p1', title: 'E-commerce Platform', description: 'A fully-featured e-commerce site built with Next.js.', imageId: 'portfolio1' },
      { id: 'p2', title: 'SaaS Dashboard', description: 'A complex data analytics dashboard for a SaaS product.', imageId: 'portfolio2' }
    ]
  },
  {
    id: '2',
    name: 'Carlos Rodriguez',
    avatarId: 'freelancer2',
    tagline: 'Creative Graphic Designer & Branding Specialist',
    skills: ['Branding', 'Logo Design', 'UI/UX', 'Figma', 'Adobe Suite'],
    rate: '$70/hr',
    rating: 5.0,
    reviews: 121,
    location: 'Miami, FL',
    profileSummary: 'Award-winning graphic designer with a knack for creating memorable brands. I help businesses tell their story through compelling visuals.',
     experience: [
      { title: 'Lead Designer', company: 'DesignHub', duration: '2017 - Present' },
      { title: 'Graphic Designer', company: 'Artify', duration: '2014 - 2017' }
    ],
    portfolio: [
      { id: 'p3', title: 'Brand Identity for a Startup', description: 'Complete branding package including logo, color palette, and style guide.', imageId: 'portfolio3' },
    ]
  },
  {
    id: '3',
    name: 'Emily White',
    avatarId: 'freelancer3',
    tagline: 'Data Scientist & Machine Learning Engineer',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Data Visualization', 'SQL'],
    rate: '$110/hr',
    rating: 4.8,
    reviews: 45,
    location: 'Remote',
    profileSummary: 'Data scientist with a PhD and a passion for turning data into actionable insights. Specializing in natural language processing and predictive modeling.',
     experience: [
      { title: 'Machine Learning Scientist', company: 'AI Innovations', duration: '2019 - Present' },
      { title: 'Data Analyst', company: 'StatCo', duration: '2016 - 2019' }
    ],
    portfolio: [
       { id: 'p2', title: 'Sentiment Analysis Model', description: 'A model to analyze customer feedback sentiment with 95% accuracy.', imageId: 'portfolio2' },
    ]
  },
  {
    id: '4',
    name: 'David Chen',
    avatarId: 'freelancer4',
    tagline: 'SEO-driven Content Writer & Strategist',
    skills: ['Content Strategy', 'SEO', 'Copywriting', 'Blogging', 'Editing'],
    rate: '$60/hr',
    rating: 4.9,
    reviews: 98,
    location: 'Denver, CO',
    profileSummary: 'I craft compelling, high-ranking content that drives traffic and conversions. Experienced in both B2B and B2C tech industries.',
     experience: [
      { title: 'Senior Content Manager', company: 'ContentFlow', duration: '2018 - Present' },
      { title: 'Copywriter', company: 'WriteRight', duration: '2016 - 2018' }
    ],
    portfolio: []
  },
   {
    id: '5',
    name: 'Sophia Loren',
    avatarId: 'freelancer5',
    tagline: 'DevOps & Cloud Infrastructure Expert',
    skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Docker'],
    rate: '$120/hr',
    rating: 5.0,
    reviews: 60,
    location: 'Remote',
    profileSummary: 'Certified AWS Solutions Architect helping companies build robust, scalable, and secure cloud infrastructure. I automate everything.',
     experience: [
      { title: 'DevOps Engineer', company: 'Cloudy Inc.', duration: '2017 - Present' },
    ],
    portfolio: []
  },
  {
    id: '6',
    name: 'Michael Brown',
    avatarId: 'freelancer6',
    tagline: 'Project Manager | Agile & Scrum Master',
    skills: ['Agile', 'Scrum', 'Jira', 'Project Planning', 'Risk Management'],
    rate: '$85/hr',
    rating: 4.9,
    reviews: 75,
    location: 'Chicago, IL',
    profileSummary: 'Certified Scrum Master with a track record of delivering complex software projects on time and within budget. I facilitate communication and remove impediments.',
     experience: [
      { title: 'Project Manager', company: 'SoftDev', duration: '2016 - Present' },
    ],
    portfolio: []
  },
];

export const featuredJobs = allJobs.slice(0, 6);
export const topFreelancers = allFreelancers.slice(0, 4);

export const conversations: Conversation[] = [
  {
    id: '1',
    participant: {
      name: 'Alice Johnson',
      avatarId: 'freelancer1',
    },
    lastMessage: 'Sounds great! I can start on Monday.',
    timestamp: '10:42 AM',
    unread: false,
  },
  {
    id: '2',
    participant: {
      name: 'Innovate Inc.',
      avatarId: 'company1',
    },
    lastMessage: 'Can you send over the contract?',
    timestamp: 'Yesterday',
    unread: true,
  },
   {
    id: '3',
    participant: {
      name: 'Creative Solutions',
      avatarId: 'company2',
    },
    lastMessage: 'We were impressed with your portfolio.',
    timestamp: '2 days ago',
    unread: false,
  },
];

export const messages: Message[] = [
    { id: '1', sender: 'other', text: 'Hi there! We saw your profile and were very impressed with your work. We have a Senior Frontend Developer role we think you\'d be a great fit for.', timestamp: '9:30 AM', avatarId: 'company1' },
    { id: '2', sender: 'me', text: 'Hello! Thanks for reaching out. The role sounds interesting. Could you tell me more about the project and the team?', timestamp: '9:32 AM', avatarId: 'freelancer7' },
    { id: '3', sender: 'other', text: 'Of course. We\'re building a new analytics dashboard for a major client in the finance industry. The team is a mix of 5 senior and mid-level engineers. We use React, TypeScript, and Next.js.', timestamp: '9:35 AM', avatarId: 'company1' },
    { id: '4', sender: 'me', text: 'That sounds right up my alley. I have extensive experience with those technologies. What are the next steps?', timestamp: '9:38 AM', avatarId: 'freelancer7' },
    { id: '5', sender: 'other', text: 'Great! We\'d like to schedule a brief 30-minute call to discuss further. Are you available tomorrow afternoon?', timestamp: '9:40 AM', avatarId: 'company1' },
];

export const currentUser = allFreelancers[0];

    