export const COMPANY = {
  name: "Elevate Careers",
  tagline: "Transforming Careers. Empowering Futures.",
  description:
    "Elevate Careers helps students and professionals achieve career growth through career guidance, resume building, interview preparation, placement assistance, LinkedIn optimization and professional mentoring.",
  mission:
    "To empower individuals with the right guidance, skills and opportunities to build successful careers.",
  vision:
    "To become India's most trusted career development and placement consulting company.",
  location: "BTM Layout, Bengaluru, Karnataka, India",
  email: "info@elevatecareers.in",
  whatsapp: "917090612992",
  url: "https://elevatecareers.in",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: "5,000+", label: "Students Guided" },
  { value: "92%", label: "Interview Success Rate" },
  { value: "200+", label: "Partner Companies" },
  { value: "4.9/5", label: "Average Rating" },
] as const;

export const SERVICES = [
  {
    id: "resume",
    title: "Resume Building & Optimization",
    description:
      "Stand out to recruiters with ATS-friendly, professionally structured resumes that showcase your skills, experience, and achievements.",
    icon: "FileText",
  },
  {
    id: "counseling",
    title: "Career Counseling",
    description:
      "Get clarity on your career path with personalized guidance for students, freshers, and professionals to identify the right opportunities, skills, and growth strategies.",
    icon: "Compass",
  },
  {
    id: "interview",
    title: "Interview Preparation",
    description:
      "Build confidence and crack interviews with mock sessions, detailed feedback, and proven strategies for HR, technical, and managerial rounds.",
    icon: "MessageSquare",
  },
  {
    id: "linkedin",
    title: "LinkedIn Optimization",
    description:
      "Profile makeover, keyword strategy, and content tips to attract recruiters.",
    icon: "Share2",
  },
  {
    id: "placement",
    title: "Job Placement Assistance",
    description:
      "Connect with the right opportunities through job identification, application strategy support, and hiring-process assistance to help secure rewarding careers.",
    icon: "Briefcase",
  },
  {
    id: "mock",
    title: "Mock Interviews",
    description:
      "Industry-expert mock sessions with detailed feedback and improvement plans.",
    icon: "Users",
  },
  {
    id: "roadmap",
    title: "Career Roadmap Planning",
    description:
      "Personalized 6–24 month roadmaps with milestones, skills, and certifications.",
    icon: "Map",
  },
] as const;

export const ROADMAP_STEPS = [
  {
    step: 1,
    title: "Discover",
    description: "Assess strengths, interests, and market fit through structured profiling.",
  },
  {
    step: 2,
    title: "Plan",
    description: "Build a personalized roadmap with skills, timelines, and target roles.",
  },
  {
    step: 3,
    title: "Prepare",
    description: "Resume, LinkedIn, and interview prep aligned to your dream companies.",
  },
  {
    step: 4,
    title: "Place",
    description: "Mock interviews, referrals, and placement support until you land the offer.",
  },
] as const;

export const SUCCESS_STORIES = [
  {
    name: "Ananya Krishnan",
    role: "Software Engineer @ Infosys",
    before: "Fresher, unclear career path",
    after: "Placed within 3 months of mentorship",
    quote:
      "Elevate Careers helped me structure my learning and nail every interview round.",
  },
  {
    name: "Rohit Sharma",
    role: "Product Analyst @ Flipkart",
    before: "Career switch from sales",
    after: "Successful transition to product",
    quote:
      "The career roadmap and mock interviews gave me the confidence to switch industries.",
  },
  {
    name: "Priya Menon",
    role: "Data Analyst @ Deloitte",
    before: "Gap year after graduation",
    after: "Offer from Big 4 consulting",
    quote:
      "Resume and LinkedIn optimization alone doubled my recruiter responses.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "The mock interviews were incredibly realistic. I walked into my Amazon interview knowing exactly what to expect.",
    author: "Karthik Reddy",
    program: "Interview Preparation",
    rating: 5,
  },
  {
    quote:
      "My mentor helped me pivot from mechanical engineering to data science. I couldn't have done it alone.",
    author: "Sneha Iyer",
    program: "Career Counseling",
    rating: 5,
  },
  {
    quote:
      "Placement assistance connected me with three companies in two weeks. Got my offer on the first try.",
    author: "Mohammed Ali",
    program: "Placement Assistance",
    rating: 5,
  },
  {
    quote:
      "The career roadmap broke down a overwhelming goal into weekly actions. Game changer for busy professionals.",
    author: "Divya Nair",
    program: "Career Roadmap",
    rating: 5,
  },
] as const;

export const FAQ = [
  {
    question: "Who can benefit from Elevate Careers?",
    answer:
      "Students, fresh graduates, working professionals seeking growth, and career switchers across IT, business, design, and more.",
  },
  {
    question: "How long does the career counseling program take?",
    answer:
      "Most programs run 4–12 weeks depending on your goals. We offer flexible packages from single sessions to full mentorship.",
  },
  {
    question: "Do you guarantee placements?",
    answer:
      "We provide placement assistance, referrals, and interview prep—but success depends on your effort and market conditions. Our 92% interview success rate reflects strong preparation outcomes.",
  },
  {
    question: "Are sessions online or in-person?",
    answer:
      "All sessions are available online via video call. In-person workshops are held periodically at our Bengaluru office.",
  },
  {
    question: "What is the pricing for services?",
    answer:
      "Packages start from affordable single-session plans to comprehensive mentorship. Contact us for a customized quote based on your needs.",
  },
  {
    question: "Can you help with international careers?",
    answer:
      "Yes—we support resume and LinkedIn optimization for global roles, plus guidance on remote and overseas opportunities.",
  },
] as const;
