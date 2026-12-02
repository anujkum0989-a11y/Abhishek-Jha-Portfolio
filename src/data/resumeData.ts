export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  location: string;
  description: string;
  highlights: string[];
  skillsUsed: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  description: string;
}

export interface Skill {
  name: string;
  category: "Strategic" | "Analytics" | "Leadership" | "Operational";
  level: number;
  description: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: "Strategic Growth" | "Data & Analytics" | "Operations" | "Enterprise Transformation";
  tagline: string;
  coverImage: string;
  galleryImages: string[];
  overview: string;
  client: string;
  year: string;
  role: string;
  features: string[];
  techStack: string[];
  challenges: string;
  solution: string;
  impact: {
    metric: string;
    label: string;
  }[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export interface CivilSocietyMetric {
  value: string;
  label: string;
  icon: "Layers" | "Users" | "HeartHandshake" | "MapPin" | "Megaphone" | "IndianRupee";
}

export interface CommunityLeadership {
  partLabel: string;
  heading: string;
  position: string;
  organization: string;
  location: string;
  period: string;
  engagement: string;
  metrics: CivilSocietyMetric[];
  responsibilities: string[];
  focusAreas: string[];
}

export interface CreativeWorkTimelineItem {
  period: string;
  title: string;
  description: string;
  isOngoing?: boolean;
}

export interface CreativeWorkDiscipline {
  title: string;
  subtitle: string;
  icon: "Theater" | "Clapperboard" | "Drama" | "Megaphone";
}

export interface CreativeWorkData {
  partLabel: string;
  heading: string;
  category: string;
  period: string;
  status: string;
  contributions: string[];
  disciplines: CreativeWorkDiscipline[];
  timeline: CreativeWorkTimelineItem[];
}

export interface CivilSocietyData {
  eyebrow: string;
  intro: string;
  communityLeadership: CommunityLeadership;
  creativeWork: CreativeWorkData;
}

export const RESUME_DATA = {
  personalInfo: {
    name: "Abhishek Jha",
    title: "Business Entrepreneur",
    profileImage: "/profile.jpg",
    headline: "Transforming Vision into Strategic Growth & Operational Excellence",
    email: "abhishek.jha@example.com",
    phone: "+44 7911 123456",
    location: "Edinburgh, United Kingdom & International",
    availability: "Available for Strategic Advisory & Entrepreneurial Projects",
    bio: "I'm a Business Entrepreneur working to better understand the possibilities of changing the world through creative business skills. Expertise includes project design and management, data analysis and interpretation, and the development and implementation of research tools.",
    fullBio: [
      "With over a decade of executive leadership spanning international markets, IT solutions, luxury hospitality, and telecommunications, I specialize in bridging complex strategic visions with high-impact execution.",
      "My career has been defined by orchestrating multi-million pound business transformations, deploying cutting-edge data analytics frameworks, and creating resilient strategic partnerships that unlock sustainable revenue streams.",
      "Holding an International Business degree from Edinburgh Napier University, I combine rigorous research methodologies with entrepreneurial agility to drive growth for enterprises across the UK, Europe, and Asia."
    ],
    stats: [
      { value: 14, suffix: "+", label: "Years Experience" },
      { value: 50, suffix: "+", label: "Projects Managed" },
      { value: 15, suffix: "+", label: "Strategic Partnerships" },
      { value: 100, suffix: "%", label: "Client Satisfaction" }
    ],
    socials: [
      { platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
      { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
      { platform: "GitHub", url: "https://github.com", icon: "Github" },
      { platform: "Email", url: "mailto:abhishek.jha@example.com", icon: "Mail" }
    ]
  },

  education: [
    {
      id: "edu-1",
      institution: "Edinburgh Napier University",
      degree: "Bachelor of Arts / Master of Science",
      field: "International Business",
      period: "Edinburgh, Scotland",
      location: "United Kingdom",
      description: "Focused on global trade frameworks, cross-border corporate strategy, statistical business modeling, research tool development, and market expansion tactics."
    }
  ] as Education[],

  experience: [
    {
      id: "exp-6",
      company: "Medbridge AI",
      role: "CEO & Founder",
      period: "June 2025 – Present",
      isCurrent: true,
      location: "International",
      description: "Leading Medbridge AI, an Enterprise AI Healthcare Platform focused on transforming healthcare delivery through advanced artificial intelligence solutions.",
      highlights: [
        "Founded and launched an Enterprise AI Healthcare Platform to drive innovation in healthcare technology.",
        "Spearheading strategic vision and product development for AI-driven healthcare solutions.",
        "Building partnerships and establishing market presence in the healthcare AI sector."
      ],
      skillsUsed: ["AI & Healthcare", "Enterprise Strategy", "Product Leadership", "Startup Operations"]
    },
    {
      id: "exp-5",
      company: "Aronofy & Medbridge",
      role: "CEO & Founder",
      period: "May 2025 – Present",
      isCurrent: true,
      location: "International",
      description: "Leading Aronofy, a career and internship platform connecting job seekers with verified recruiters and quality opportunities across industries.",
      highlights: [
        "Founded and launched a career platform focused on internships, job opportunities, and verified recruiter connections.",
        "Developing scalable solutions to bridge the gap between job seekers and quality employment opportunities.",
        "Building a trusted ecosystem with verified recruiters and streamlined application processes."
      ],
      skillsUsed: ["Platform Strategy", "Recruitment Tech", "Business Development", "Startup Leadership"]
    },
    {
      id: "exp-1",
      company: "Emily International",
      role: "Director",
      period: "2023 – April 2025",
      isCurrent: false,
      location: "International",
      description: "Directing overall enterprise strategy, global expansion, strategic joint ventures, and high-level corporate governance.",
      highlights: [
        "Led global strategic operations resulting in a 35% growth in international enterprise client portfolio.",
        "Implemented standardized project management and data-driven evaluation models across multi-region teams.",
        "Formulated key strategic partnerships with European and Asian market distributors."
      ],
      skillsUsed: ["Project Design", "Strategic Partnerships", "Data Analysis", "Global Operations"]
    },
    {
      id: "exp-2",
      company: "Spark & Bloom IT Solutions",
      role: "Director of Business Development",
      period: "2018 – 2023",
      isCurrent: false,
      location: "UK / Remote",
      description: "Spearheaded sales management, IT product design strategies, client relations, and market penetration for enterprise SaaS & software solutions.",
      highlights: [
        "Scaled annual business development pipeline by £4.2M over a 5-year tenure through strategic B2B client acquisition.",
        "Designed custom research tools to interpret customer usage metrics and optimize product feature roadmaps.",
        "Negotiated multi-year technology contracts with Fortune 500 financial and retail partners."
      ],
      skillsUsed: ["Sales Management", "Public Relations", "Data Interpretation", "Customer Relations"]
    },
    {
      id: "exp-3",
      company: "JJW Hotels & Resorts",
      role: "General Manager",
      period: "2014 – 2017",
      isCurrent: false,
      location: "United Kingdom",
      description: "Oversaw luxury hotel operations, profit & loss management, high-net-worth client relations, and team leadership across premier hospitality properties.",
      highlights: [
        "Managed £12M annual operational budget while increasing gross operating profit margin by 18%.",
        "Overhauled customer service quality assurance frameworks, achieving a 98% positive guest review score.",
        "Pioneered data-driven yield management pricing strategies to maximize RevPAR (Revenue Per Available Room)."
      ],
      skillsUsed: ["Customer Relations", "P&L Management", "Team Leadership", "Data Analysis"]
    },
    {
      id: "exp-4",
      company: "Aircel Limited",
      role: "Human Resources Administrator",
      period: "2010 – 2013",
      isCurrent: false,
      location: "India",
      description: "Managed talent acquisition frameworks, employee relations, organizational policy development, and cross-departmental HR analytics.",
      highlights: [
        "Streamlined onboarding procedures for over 450 corporate and field staff across regional headquarters.",
        "Developed employee performance evaluation tools based on statistical analytics and key productivity metrics.",
        "Facilitated executive leadership workshops and public relations events."
      ],
      skillsUsed: ["HR Analytics", "Public Relations", "Organizational Design", "Process Optimization"]
    }
  ] as WorkExperience[],

  skills: [
    {
      name: "Project Management",
      category: "Strategic",
      level: 95,
      description: "End-to-end project lifecycle design, Agile/Scrum execution, risk mitigation, and milestone tracking."
    },
    {
      name: "Data Analysis & Interpretation",
      category: "Analytics",
      level: 92,
      description: "Quantitative business analytics, statistical modeling, research tool implementation, and reporting."
    },
    {
      name: "Customer Relations",
      category: "Operational",
      level: 90,
      description: "High-value client retention frameworks, NPS optimization, and key account management."
    },
    {
      name: "Strategic Partnerships",
      category: "Leadership",
      level: 96,
      description: "Cross-border joint ventures, contract negotiation, alliance development, and ecosystem expansion."
    },
    {
      name: "Sales Management",
      category: "Strategic",
      level: 88,
      description: "B2B pipeline optimization, revenue forecasting, go-to-market execution, and deal closing."
    },
    {
      name: "Public Relations",
      category: "Leadership",
      level: 86,
      description: "Brand reputation positioning, corporate communications, media relations, and event hosting."
    }
  ] as Skill[],

  languages: [
    { name: "English", level: "Native / Full Professional", proficiency: 100 },
    { name: "Hindi", level: "Native / Bilingual", proficiency: 100 }
  ],

  services: [
    {
      id: "srv-1",
      number: "01",
      title: "Strategic Business Design & Advisory",
      subtitle: "Scalable Growth Architecture",
      description: "Crafting bulletproof market penetration plans, revenue optimization models, and corporate restructuring strategies tailored for high-growth enterprises.",
      deliverables: [
        "Market Feasibility & Entry Analysis",
        "Business Model Canvas & Blueprinting",
        "Cross-Border Expansion Roadmap",
        "Investor Readiness & Pitch Advisory"
      ],
      icon: "TrendingUp"
    },
    {
      id: "srv-2",
      number: "02",
      title: "Project Design & Governance",
      subtitle: "Flawless Execution Standards",
      description: "Architecting end-to-end project management frameworks, defining milestone tracking systems, and mitigating operational risks to deliver projects on time and within budget.",
      deliverables: [
        "Comprehensive Project Management Frameworks",
        "Resource Allocation & Budget Optimization",
        "Agile & Waterfall Governance Models",
        "Risk Assessment & Contingency Planning"
      ],
      icon: "Kanban"
    },
    {
      id: "srv-3",
      number: "03",
      title: "Data Analysis & Research Tool Implementation",
      subtitle: "Data-Driven Decision Intelligence",
      description: "Designing bespoke research instruments and data analytics dashboards that translate complex datasets into actionable executive insights.",
      deliverables: [
        "Quantitative Data Modeling & Forecasting",
        "Custom Research Survey & Assessment Tools",
        "Executive Analytics Dashboards",
        "Customer Behavioral Insights Analytics"
      ],
      icon: "BarChart3"
    },
    {
      id: "srv-4",
      number: "04",
      title: "Strategic Partnership & Deal Development",
      subtitle: "High-Impact Alliances",
      description: "Identifying, structuring, and negotiating high-value corporate alliances, distribution networks, and strategic joint ventures across global sectors.",
      deliverables: [
        "Partnership Ecosystem Mapping",
        "Joint Venture Structure & Terms",
        "B2B Sales Pipeline & Key Account Acquisition",
        "Contract Negotiation Strategy"
      ],
      icon: "Handshake"
    },
    {
      id: "srv-5",
      number: "05",
      title: "Public Relations & Executive Reputation",
      subtitle: "Brand Leadership",
      description: "Building compelling corporate narratives, executive media positioning, and stakeholder engagement programs that build lasting market trust.",
      deliverables: [
        "Corporate Brand Positioning",
        "Crisis Communication & Risk Mitigation",
        "Stakeholder & Investor Relations",
        "Media & Keynote Engagement Design"
      ],
      icon: "Megaphone"
    }
  ] as Service[],

  projects: [
    {
      id: "proj-1",
      title: "Global Enterprise Transformation Blueprint",
      category: "Strategic Growth",
      tagline: "Multi-regional restructuring and data governance framework for Emily International",
      coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop"
      ],
      overview: "Spearheaded a complete operational and strategic transformation for Emily International, streamlining cross-border workflows across Europe and Asia into a unified digital management dashboard.",
      client: "Emily International",
      year: "2023 – 2024",
      role: "Lead Executive Director",
      features: [
        "Custom executive real-time performance KPI dashboard",
        "Cross-border team collaboration protocol design",
        "Automated vendor evaluation research tools",
        "Unified financial reporting and margin tracking"
      ],
      techStack: ["PowerBI", "Asana Enterprise", "Custom Statistical Models", "Salesforce CRM", "Notion Executive Workspace"],
      challenges: "Fragmented multi-country communication channels and inconsistent project tracking systems caused operational delays and reduced profit margins by 12%.",
      solution: "Implemented an integrated data-driven governance framework with custom research tools to monitor team output, optimize vendor contracts, and standardize project delivery timelines.",
      impact: [
        { metric: "+35%", label: "International Client Expansion" },
        { metric: "£2.8M", label: "Cost Savings via Process Optimization" },
        { metric: "99.4%", label: "On-Time Milestone Delivery" }
      ],
      liveUrl: "https://example.com/case-study-1",
      githubUrl: "https://github.com/example/enterprise-transform"
    },
    {
      id: "proj-2",
      title: "SaaS Business Development Accelerator",
      category: "Data & Analytics",
      tagline: "Data-driven B2B sales pipeline overhaul for Spark & Bloom IT Solutions",
      coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop"
      ],
      overview: "Engineered a comprehensive sales management framework and customer usage analytical tool that boosted B2B customer acquisition and enterprise retention rates.",
      client: "Spark & Bloom IT Solutions",
      year: "2021 – 2023",
      role: "Director of Business Development",
      features: [
        "Predictive churn analysis tool using quantitative user data",
        "Automated lead scoring and qualification matrix",
        "Enterprise contract negotiation playbook",
        "Strategic channel partner incentive program"
      ],
      techStack: ["HubSpot CRM", "Tableau", "Python Data Analytics", "Google Analytics 4", "Jira Product Discovery"],
      challenges: "High churn rates among mid-tier SaaS accounts due to lack of visibility into feature utilization patterns and slow response times from account managers.",
      solution: "Developed custom telemetry research tools to track user engagement trends, triggering proactive account management interventions before contract renewal cycles.",
      impact: [
        { metric: "£4.2M", label: "Pipeline Revenue Added" },
        { metric: "42%", label: "Increase in Deal Close Rate" },
        { metric: "88%", label: "Reduction in Account Churn" }
      ],
      liveUrl: "https://example.com/case-study-2"
    },
    {
      id: "proj-3",
      title: "Luxury Resort Yield & Revenue Maximizer",
      category: "Operations",
      tagline: "RevPAR optimization and premium guest experience framework at JJW Hotels & Resorts",
      coverImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop"
      ],
      overview: "Restructured operational P&L, introduced dynamic pricing algorithms, and elevated customer relations to achieve record-setting operational margins across UK hospitality locations.",
      client: "JJW Hotels & Resorts",
      year: "2014 – 2017",
      role: "General Manager",
      features: [
        "Algorithmic room rate yield management matrix",
        "Luxury guest feedback analytics survey framework",
        "Staff excellence training and incentive program",
        "Energy efficiency and vendor cost reduction program"
      ],
      techStack: ["Opera PMS", "Ideas Revenue Optimization", "Qualtrics CX Analytics", "Excel Advanced VBA Tools"],
      challenges: "Seasonal occupancy fluctuations led to unpredictable revenue streams and underutilized luxury suite inventory during off-peak autumn/winter periods.",
      solution: "Introduced dynamic yield pricing models coupled with high-value corporate event partnerships and targeted public relations campaigns.",
      impact: [
        { metric: "+18%", label: "Gross Profit Margin Increase" },
        { metric: "98%", label: "Customer Satisfaction Score" },
        { metric: "£12M", label: "Budget Efficiently Managed" }
      ],
      liveUrl: "https://example.com/case-study-3"
    },
    {
      id: "proj-4",
      title: "Telecom Workforce Analytics & Talent Engine",
      category: "Enterprise Transformation",
      tagline: "Statistical employee performance and organizational tool rollout at Aircel Limited",
      coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1000&auto=format&fit=crop"
      ],
      overview: "Designed and executed quantitative HR evaluation instruments, optimizing talent deployment for over 450 personnel across telecommunications regional hubs.",
      client: "Aircel Limited",
      year: "2010 – 2013",
      role: "Human Resources Administrator",
      features: [
        "Multi-variate employee competency matrix",
        "Automated onboarding and compliance workflow",
        "Public relations & internal corporate communications program",
        "Executive leadership workshop series"
      ],
      techStack: ["SAP SuccessFactors", "SPSS Statistical Package", "MS Excel Analytics", "Internal HRIS Portals"],
      challenges: "High staff turnover in regional customer touchpoints and inconsistent performance appraisal standards reduced overall field productivity.",
      solution: "Crafted standardized research tools and performance metrics, introducing transparent incentive benchmarks and structured professional development pathways.",
      impact: [
        { metric: "450+", label: "Employees Onboarded & Evaluated" },
        { metric: "30%", label: "Decrease in Annual Turnover" },
        { metric: "95%", label: "Internal Compliance Rate" }
      ],
      liveUrl: "https://example.com/case-study-4"
    }
  ] as Project[],

  achievements: [
    {
      id: "ach-1",
      title: "International Business Leadership Award",
      organization: "Edinburgh Business Forum",
      year: "2023",
      description: "Recognized for exemplary strategic partnership design and cross-border commercial expansion execution.",
      badge: "Trophy"
    },
    {
      id: "ach-2",
      title: "Excellence in Enterprise Growth & Innovation",
      organization: "UK Tech & Business Association",
      year: "2021",
      description: "Awarded for driving over £4M+ in B2B IT software pipeline revenue through customized research tools.",
      badge: "Award"
    },
    {
      id: "ach-3",
      title: "Luxury Hospitality Management Distinction",
      organization: "International Hotelier Society",
      year: "2016",
      description: "Honored for achieving peak RevPAR performance and 98% customer satisfaction score across resort properties.",
      badge: "Star"
    }
  ] as Achievement[],

  testimonials: [
    {
      id: "test-1",
      quote: "Abhishek possesses a rare combination of sharp analytical intellect and natural entrepreneurial vision. His project design frameworks completely transformed our international partner network.",
      name: "Marcus Vance",
      title: "Managing Partner",
      company: "Vance & Partners Global",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
      rating: 5
    },
    {
      id: "test-2",
      quote: "Working with Abhishek at Spark & Bloom was a masterclass in business development. His custom data research tools allowed us to target high-value B2B accounts with precision.",
      name: "Elena Rostova",
      title: "Chief Commercial Officer",
      company: "Spark & Bloom IT Solutions",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
      rating: 5
    },
    {
      id: "test-3",
      quote: "Abhishek’s leadership at JJW Hotels increased operational margins while elevating customer service standards to unprecedented levels. He is an outstanding strategist.",
      name: "Sir David Sterling",
      title: "Senior Board Director",
      company: "JJW Executive Hospitality Group",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      rating: 5
    }
  ] as Testimonial[],

  blogs: [
    {
      id: "blog-1",
      title: "Designing Research Tools for High-Stakes Business Decisions",
      excerpt: "How quantitative analytics and bespoke research instruments turn strategic uncertainty into predictable revenue growth.",
      content: "In today's volatile economic landscape, relying purely on intuition is no longer sufficient for enterprise leadership. Building custom data collection tools—from granular customer sentiment surveys to predictive churn matrices—allows executives to base strategic investments on empirical evidence. This article outlines the step-by-step methodology for designing research tools that bridge raw data and high-yield strategic execution.",
      category: "Data Strategy",
      date: "October 14, 2024",
      readTime: "6 min read",
      coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "blog-2",
      title: "The Architecture of Cross-Border Strategic Partnerships",
      excerpt: "Key principles for negotiating joint ventures and multi-regional business alliances across European and Asian markets.",
      content: "Expanding an enterprise internationally requires more than standard sales tactics. It demands cultural intelligence, structured joint venture governance, and mutually lucrative commercial terms. In this article, I analyze how we built resilient partnerships at Emily International that delivered 35% growth while preserving operational control and brand integrity.",
      category: "Global Strategy",
      date: "August 28, 2024",
      readTime: "8 min read",
      coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "blog-3",
      title: "Maximizing P&L Through Operational & Customer Relations Mastery",
      excerpt: "Lessons from luxury hospitality management on yield optimization, NPS scores, and premium pricing models.",
      content: "Hospitality provides one of the purest tests of business leadership: fixed overheads, volatile demand, and high customer expectations. By deploying dynamic pricing algorithms and personalizing customer relations, we unlocked an 18% gross margin increase at JJW Hotels. Discover the operational principles applicable to any customer-centric business model.",
      category: "Operations",
      date: "June 12, 2024",
      readTime: "5 min read",
      coverImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop"
    }
  ] as BlogPost[],

  gallery: [
    {
      id: "gal-1",
      title: "Global Business Summit Keynote",
      category: "Speaking & Events",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop",
      caption: "Delivering keynote address on International Trade & Data Governance in London."
    },
    {
      id: "gal-2",
      title: "Executive Strategy Workshop",
      category: "Leadership",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
      caption: "Leading a multi-day strategic design sprint for Spark & Bloom corporate directors."
    },
    {
      id: "gal-3",
      title: "Edinburgh Napier University Alumni Panel",
      category: "Academic",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
      caption: "Discussing cross-border entrepreneurship with international business scholars."
    },
    {
      id: "gal-4",
      title: "Strategic Alliance Signing Ceremony",
      category: "Partnerships",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop",
      caption: "Finalizing European distribution joint venture for Emily International."
    }
  ] as GalleryItem[],

  civilSociety: {
    eyebrow: "Social Impact & Creative Pursuits",
    intro:
      "Beyond commercial leadership, a commitment to community development, social awareness, and creative expression has shaped a meaningful part of the professional journey.",
    communityLeadership: {
      partLabel: "Part A — Community Leadership & Social Impact",
      heading: "Community Leadership & Social Impact",
      position: "Project Coordinator",
      organization: "Eternal Life Religious Charity Trust",
      location: "Varanasi, India",
      period: "2020 – 2025",
      engagement: "Part-time",
      metrics: [
        { value: "28", label: "Community Programmes", icon: "Layers" },
        { value: "5,000", label: "People Reached Annually", icon: "Users" },
        { value: "32", label: "Volunteers Coordinated", icon: "HeartHandshake" },
        { value: "11", label: "Locations", icon: "MapPin" },
        { value: "78", label: "Awareness Drives", icon: "Megaphone" },
        { value: "₹10.5 Lakh", label: "Budget Managed", icon: "IndianRupee" },
      ],
      responsibilities: [
        "Planned and delivered 28 community programmes covering education, health camps, food distribution, and women's empowerment, reaching approximately 5,000 people annually.",
        "Recruited, trained, and coordinated a team of 32 volunteers across 11 locations.",
        "Organised 78 awareness drives and events focused on hygiene, literacy, and elder care.",
        "Developed working relationships with local schools, hospitals, panchayats, and other NGOs to expand the Trust's outreach.",
        "Prepared activity reports, managed budgets of approximately INR 10.5 lakh, and maintained documentation for donors and trustees.",
        "Established the Trust's website and digital records system in 2020.",
      ],
      focusAreas: [
        "Education",
        "Health Camps",
        "Food Distribution",
        "Women's Empowerment",
        "Hygiene & Literacy",
        "Elder Care",
        "Digital Records (Est. 2020)",
      ],
    },
    creativeWork: {
      partLabel: "Part B — Film Production, Acting & Theatre",
      heading: "Film Production, Acting & Theatre",
      category: "Film Production, Acting and Theatre — Social Activism",
      period: "2017 – Present",
      status: "Ongoing",
      contributions: [
        "Work in film production, acting, and theatre as an actor and producer, using performance as a medium for social activism.",
        "Communicate social-cause messages directly to the public through skits, dance performances, and short dramas.",
        "Participated in similar performance and theatre activities during school and college years before continuing this work on an ongoing basis from 2017.",
      ],
      disciplines: [
        { title: "Acting", subtitle: "Actor & Stage", icon: "Theater" },
        { title: "Film Production", subtitle: "Producer", icon: "Clapperboard" },
        { title: "Theatre & Skits", subtitle: "Dance & Short Dramas", icon: "Drama" },
        { title: "Social Awareness", subtitle: "Public Activism", icon: "Megaphone" },
      ],
      timeline: [
        {
          period: "School & College Years",
          title: "Formative Performance & Theatre",
          description:
            "Participated in performance and theatre activities during school and college years, building foundational stage presence and public expression.",
          isOngoing: false,
        },
        {
          period: "2017 – Present",
          title: "Film Production, Acting & Theatre — Social Activism",
          description:
            "Ongoing work as an actor and producer communicating social-cause messages directly to the public through skits, dance performances, and short dramas.",
          isOngoing: true,
        },
      ],
    },
  } as CivilSocietyData
};
