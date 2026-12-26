import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Centralized portfolio configuration.
 * Populated directly from Skanda M Rao's resume (Dec 2026) and provided details.
 * Update github / linkedin / instagram / siteUrl below when ready.
 */
export const portfolioConfig: PortfolioConfig = {
  brand: {
    monogram: "SMR",
    fullName: "Skanda M Rao",
    footerTagline: "Curiosity. Creativity. Code. Continuous Growth.",
  },

  hero: {
    greeting: "Hi, I'm Skanda M Rao.",
    headline: "Building Intelligent Solutions Through Technology & Creativity.",
    rotatingRoles: [
      "AI & Machine Learning Engineer",
      "Generative & Agentic AI Builder",
      "BI & Data Analytics Intern",
      "Full-Stack Software Developer",
      "Technical Speaker & Student Leader",
    ],
    description:
      "Computer Science undergraduate specializing in AI & ML, building practical solutions with Python, Generative AI, Agentic AI, NLP, and LLMs—from conversational AI and RAG workflows to full-stack intelligent systems.",
    currentFocus: "BI & Data Analytics Intern at ABB · Building AI Systems",
    showAvailabilityBadge: true,
    // Add your photo at public/images/profile.jpg and set "/images/profile.jpg" below.
    profileImage: "/images/profile.jpg",
  },

  about: {
    whoIAm:
      "I am a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at Maharaja Institute of Technology, Mysore (2023–2027). With hands-on experience across conversational AI, RAG-based applications, agentic workflows, BI analytics, and full-stack development, I enjoy solving real-world problems and building systems that create impact beyond the classroom.",
    whatIDo: [
      "Build Generative AI, Agentic AI, RAG, and LLM-powered applications.",
      "Develop full-stack web apps using React, Next.js, TypeScript, and FastAPI.",
      "Analyze data and build BI dashboards using Power BI, Excel, DAX, and SQL.",
      "Lead student initiatives, editorial teams, and technical workshops.",
      "Deliver hands-on sessions on AI tools, Git/GitHub, and modern workflows.",
    ],
    whatDrivesMe:
      "A passion for solving real-world problems with AI, exploring emerging technologies, mentoring peers through workshops and open source, and transforming ideas into thoughtful, practical systems.",
    education: {
      degree: "B.E. – Computer Science and Engineering",
      specialization: "Artificial Intelligence and Machine Learning",
      department: "Department of CSE–AI&ML",
      institution: "Maharaja Institute of Technology, Mysore",
      location: "Mysuru, Karnataka, India",
      expectedGraduation: "2023 – 2027 (Expected Graduation: 2027)",
      academicDetails:
        "Undergraduate engineering program focused on AI, ML, NLP, computer vision, and core software engineering.",
    },
  },

  socials: {
    email: "skandamrao2000@gmail.com",
    // Removed for privacy — leave empty unless you intentionally want it public.
    phone: "",
    // Replace these placeholders with your actual profile URLs when ready.
    github: "https://github.com/Skandamrao",
    linkedin: "https://www.linkedin.com/in/skandamrao/",
    instagram: "https://www.instagram.com/YOUR_INSTAGRAM_HANDLE",
    siteUrl: "https://YOUR_PORTFOLIO_DOMAIN.vercel.app",
  },

  location: "Mysuru, Karnataka, India",

  resume: {
    publicPath: "/Skanda_M_Rao_Resume.pdf",
    fileName: "Skanda_M_Rao_Resume.pdf",
  },

  skills: [
    {
      id: "programming-web",
      title: "Programming, Web & Backend",
      description:
        "Languages and full-stack frameworks for building responsive apps and scalable APIs.",
      icon: "code",
      skills: [
        { name: "Python" },
        { name: "Java" },
        { name: "TypeScript" },
        { name: "React.js" },
        { name: "Next.js" },
        { name: "FastAPI" },
        { name: "REST APIs" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Flutter" },
        { name: "Kotlin" },
      ],
    },
    {
      id: "ai-ml",
      title: "AI, ML & Agentic Systems",
      description:
        "Hands-on experience across LLMs, RAG, conversational AI, agents, and deep learning.",
      icon: "sparkles",
      skills: [
        { name: "Machine Learning" },
        { name: "Deep Learning" },
        { name: "Generative AI" },
        { name: "Agentic AI" },
        { name: "NLP" },
        { name: "Computer Vision" },
        { name: "LLMs" },
        { name: "RAG" },
        { name: "Prompt Engineering" },
        { name: "PyTorch" },
        { name: "TensorFlow" },
        { name: "Scikit-learn" },
        { name: "Transformers" },
        { name: "Google Gemini" },
        { name: "OpenAI GPT" },
        { name: "AI Agents" },
        { name: "AI Workflow Automation" },
      ],
    },
    {
      id: "data-bi",
      title: "BI, Data Analytics & Cloud Tools",
      description:
        "Transforming raw data into clear dashboards, KPIs, and reliable deployments.",
      icon: "palette",
      skills: [
        { name: "Microsoft Power BI" },
        { name: "Dashboard Development" },
        { name: "Data Visualization" },
        { name: "KPI Reporting" },
        { name: "Advanced Excel" },
        { name: "Power Query" },
        { name: "DAX" },
        { name: "Pivot Tables" },
        { name: "EDA & Data Cleaning" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "SQL" },
        { name: "SQLite" },
        { name: "MySQL" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Vercel" },
      ],
    },
    {
      id: "design-leadership",
      title: "Design & Leadership Skills",
      description:
        "Creative branding, public speaking, mentoring, and collaborative execution.",
      icon: "users",
      skills: [
        { name: "Leadership" },
        { name: "Public Speaking" },
        { name: "Technical Communication" },
        { name: "Team Collaboration" },
        { name: "Problem Solving" },
        { name: "Mentoring" },
        { name: "Event Management" },
        { name: "Canva" },
        { name: "Adobe Photoshop" },
        { name: "Poster Design" },
        { name: "Microsoft PowerPoint" },
      ],
    },
  ],

  projects: [
    {
      id: "pragna-vistara",
      title: "Pragna Vistara",
      subtitle: "1st Prize — Innovotsava 2026, MIT Mysore · 2026",
      categoryLabel: "Generative AI / EdTech Platform",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "AI-powered learning platform for Classes 9–12 with conceptual answer evaluation, misconception detection, and offline-first support.",
      fullDescription:
        "Built an AI-powered learning platform for Classes 9–12 featuring conceptual answer evaluation, misconception detection, and personalized learning support. Implemented with React, FastAPI, IndexedDB, and Gemini AI with offline-first learning capabilities. Awarded 1st Prize at Innovotsava 2026 – Discovery Day, MIT Mysore.",
      problemOrPurpose:
        "Supports school students with deeper conceptual feedback and accessible learning tools that work reliably even with limited connectivity.",
      tags: ["React", "FastAPI", "Gemini AI", "IndexedDB", "Offline-First"],
      visualVariant: "pragna",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "cart-engine-ai",
      title: "Cart Engine AI",
      subtitle: "3rd Place — AUTOWN'25, BITS Pilani Hyderabad · 2026",
      categoryLabel: "Agentic AI / Full-Stack E-Commerce",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "Full-stack agentic e-commerce platform with a Gemini-powered shopping assistant and 50+ AI agent tools built using Google ADK.",
      fullDescription:
        "Built a full-stack agentic e-commerce platform featuring a Gemini-powered AI shopping assistant supporting product discovery, recommendations, comparison, wishlists, reviews, coupons, and order tracking. Developed 50+ AI agent tools with FastAPI, Google ADK, and SQLite, integrating RBAC, SSE-based responses, voice search, analytics, seller management, and responsive UI.",
      problemOrPurpose:
        "Demonstrates how multi-tool AI agents can automate and streamline end-to-end e-commerce workflows for both shoppers and sellers.",
      tags: ["FastAPI", "Google ADK", "Gemini AI", "SQLite", "RBAC", "SSE"],
      visualVariant: "cart",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "vibe-to-code-logic-visualizer",
      title: "Vibe-to-Code Logic Visualizer",
      subtitle: "AI Code Comprehension Tool · 2026",
      categoryLabel: "Generative AI / Educational Technology",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "AI-powered learning tool that converts Python and C++ code into Mermaid.js flowcharts with beginner-friendly debugging explanations.",
      fullDescription:
        "Built an AI-powered learning tool that converts Python and C++ code into Mermaid.js flowcharts and beginner-friendly debugging explanations. Integrated FastAPI and optional ElevenLabs voice guidance to improve code comprehension and help beginners understand programming logic.",
      problemOrPurpose:
        "Helps beginners visualize execution flow and grasp debugging logic more intuitively through structured diagrams and optional spoken walkthroughs.",
      tags: ["React", "FastAPI", "Mermaid.js", "ElevenLabs", "Python", "C++"],
      visualVariant: "logic",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "nammamysuru-ai",
      title: "NammaMysuru.ai",
      subtitle: "Multilingual AI Tourism Assistant · 2026",
      categoryLabel: "Generative AI / Full-Stack Web App",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      shortDescription:
        "AI-powered tourism assistant for Mysuru with multilingual Gemini conversations, live weather, destinations, and helplines.",
      fullDescription:
        "Developed an AI-powered tourism assistant for Mysuru featuring multilingual Gemini-based conversations and real-time weather information. Built interactive modules for tourist destinations, restaurants, and emergency helplines using React, Express, SQLite, and Tailwind CSS.",
      problemOrPurpose:
        "Makes discovering local culture, dining, weather, and essential safety information in Mysuru seamless for diverse visitors.",
      tags: ["React", "TypeScript", "Express", "Gemini AI", "SQLite", "Tailwind CSS"],
      visualVariant: "nammy",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "gpt2-text-generation",
      title: "Text Generation with GPT-2",
      categoryLabel: "Generative AI / NLP",
      filterCategories: ["Artificial Intelligence", "Machine Learning", "Generative AI"],
      status: "Experimental",
      shortDescription:
        "Experimental generative AI project exploring text generation and fine-tuning workflows with GPT-2 and Hugging Face Transformers.",
      fullDescription:
        "An experimental generative AI project exploring text generation using GPT-2 and Hugging Face Transformers, focusing on tokenization, inference, and model fine-tuning workflows.",
      problemOrPurpose:
        "Built as a hands-on learning project during generative AI experimentation to understand transformer text generation pipelines.",
      tags: ["Python", "GPT-2", "Hugging Face", "Transformers", "NLP"],
      visualVariant: "gpt2",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "stable-diffusion-generation",
      title: "Stable Diffusion Image Generation",
      categoryLabel: "Generative AI",
      filterCategories: ["Artificial Intelligence", "Generative AI"],
      status: "Experimental",
      shortDescription:
        "AI image-generation project exploring Stable Diffusion text-to-image pipelines through Python workflows.",
      fullDescription:
        "An AI image-generation project exploring Stable Diffusion and text-to-image generation through Python-based workflows and Hugging Face tooling.",
      problemOrPurpose:
        "Explores how text prompts translate into visual outputs through diffusion pipelines and parameter experimentation.",
      tags: ["Python", "Stable Diffusion", "Hugging Face", "Generative AI"],
      visualVariant: "diffusion",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "image-to-image-translation",
      title: "Image-to-Image Translation Prototype",
      categoryLabel: "Deep Learning",
      filterCategories: ["Artificial Intelligence", "Machine Learning", "Generative AI"],
      status: "Prototype",
      shortDescription:
        "Learning prototype exploring image-to-image translation generator and discriminator architectures in PyTorch.",
      fullDescription:
        "A learning and experimentation project involving image-to-image translation concepts using PyTorch, focusing on generator and discriminator architecture components.",
      problemOrPurpose:
        "Explores the foundational structure of adversarial image translation networks as a prototype and learning exercise.",
      tags: ["Python", "PyTorch", "Deep Learning", "Computer Vision"],
      visualVariant: "gan",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "foodieapp",
      title: "FoodieApp",
      subtitle: "Food Delivery Mobile Application",
      categoryLabel: "Mobile Application Development",
      filterCategories: ["Mobile Application Development"],
      status: "Concept / Learning",
      shortDescription:
        "Flutter-based food delivery app concept focused on mobile development workflows and UI implementation.",
      fullDescription:
        "A Flutter-based food delivery application concept focused on exploring mobile application development workflows, screen navigation, and clean user interface implementation.",
      problemOrPurpose:
        "Created to practice building structured, responsive mobile interfaces with Flutter and Dart in Android Studio.",
      tags: ["Flutter", "Dart", "Android Studio"],
      visualVariant: "food",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "smoke-n-fumes",
      title: "Smoke N Fumes",
      categoryLabel: "Mobile Application Development",
      filterCategories: ["Mobile Application Development"],
      status: "Concept / Learning",
      shortDescription:
        "Flutter mobile app concept showcasing an exotic, supercar, and hypercar dealership experience.",
      fullDescription:
        "A mobile application concept for an exotic, supercar, and hypercar dealership experience, developed as a Flutter learning project with an emphasis on visual presentation and UI/UX.",
      problemOrPurpose:
        "Explores visually engaging automotive storefront layouts, card hierarchy, and mobile navigation patterns using Flutter.",
      tags: ["Flutter", "Dart", "UI/UX"],
      visualVariant: "supercar",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "ocean-hazard-platform",
      title: "Ocean Hazard Reporting & Analytics Platform",
      categoryLabel: "AI / Social Impact / Conceptual Project",
      filterCategories: ["Artificial Intelligence", "Conceptual Projects"],
      status: "Proposed Concept",
      isConceptual: true,
      shortDescription:
        "Proposed platform combining crowdsourced coastal hazard reports, weather data, and AI-assisted insights.",
      fullDescription:
        "A proposed platform for crowdsourced coastal hazard reporting, combining geo-tagged community reports, weather information, social media analytics, and AI-assisted insights to support awareness and response.",
      problemOrPurpose:
        "Conceptualized to explore how structured community reporting and intelligent data aggregation could aid coastal hazard awareness. Presented strictly as a proposed solution, not a deployed platform.",
      tags: ["Artificial Intelligence", "NLP", "APIs", "Data Analytics", "Geolocation"],
      visualVariant: "ocean",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
    {
      id: "aoi-ic-authentication",
      title: "AOI-Based IC Marking Authentication",
      categoryLabel: "Computer Vision / Conceptual Project",
      filterCategories: ["Artificial Intelligence", "Machine Learning", "Conceptual Projects"],
      status: "Proposed Concept",
      isConceptual: true,
      shortDescription:
        "Proposed Automated Optical Inspection concept for identifying potentially counterfeit integrated circuits.",
      fullDescription:
        "A proposed Automated Optical Inspection solution to identify potentially counterfeit integrated circuits through IC marking analysis using computer vision and image processing concepts.",
      problemOrPurpose:
        "Conceptualized to examine how optical inspection and AI/ML analysis could assist hardware verification workflows. Presented strictly as a conceptual proposal.",
      tags: ["Computer Vision", "Image Processing", "AI/ML", "Automated Optical Inspection"],
      visualVariant: "aoi",
      screenshots: [],
      githubUrl: "",
      liveDemoUrl: "",
    },
  ],

  experience: [
    {
      id: "abb",
      organization: "ABB",
      role: "Business Intelligence & Data Analytics Intern",
      period: "Nov 2026 – Present",
      type: "Internship",
      description:
        "Working on business intelligence and data analytics initiatives, supporting data analysis, dashboard management, and reporting to transform business data into meaningful insights.",
      highlights: [
        "Supporting dashboard development, management, and KPI reporting workflows.",
        "Contributing to data-driven decision-making through analytical problem-solving and data visualization.",
      ],
    },
    {
      id: "skillbit-technologies",
      organization: "Skillbit Technologies",
      role: "Artificial Intelligence Intern",
      period: "Mar 2026 – May 2026",
      type: "Internship",
      description:
        "Contributed to AI-focused projects and practical applications, applying artificial intelligence concepts to real-world problem-solving while collaborating with team members.",
      highlights: [
        "Applied AI techniques to practical, real-world project deliverables.",
        "Collaborated across team members to build hands-on technical expertise.",
      ],
    },
    {
      id: "snestron-systems",
      organization: "Snestron Systems Private Limited",
      role: "UX/UI Design Intern",
      period: "Aug 2025 – Oct 2025",
      type: "Internship",
      description:
        "Contributed to UX/UI design projects through collaborative development, creative problem-solving, and iterative feedback.",
      highlights: [
        "Strengthened user-centered design workflows and iterative prototyping.",
        "Applied creative problem-solving and collaborative project execution.",
      ],
    },
    {
      id: "prodigy-infotech",
      organization: "Prodigy InfoTech",
      role: "Generative AI Intern",
      period: "Aug 2025",
      type: "Internship",
      description:
        "Contributed to real-world Generative AI projects, applying AI concepts to practical problem-solving while exploring text and image generation workflows.",
      highlights: [
        "Explored GPT-2 text generation, Stable Diffusion, and image-to-image translation concepts.",
      ],
    },
    {
      id: "runshaw-technologies",
      organization: "RunShaw Technologies Pvt. Ltd.",
      role: "Mobile App Development Intern",
      period: "Jul 2025 – Aug 2025",
      type: "Internship",
      description:
        "Developed mobile applications using Kotlin and Flutter through hands-on assignments and project-based learning.",
      highlights: [
        "Gained practical experience in mobile app architecture, UI development, and debugging.",
        "Practiced collaborative software development workflows.",
      ],
    },
  ],

  activities: [
    {
      id: "innovatex-cosmic",
      organization: "InnovateX & COSMIC Magazine",
      role: "Head, Event Coordinator & Editorial Board",
      affiliation: "Department of CSE–AI&ML, MIT Mysore",
      description:
        "Led a one-year tenure planning and coordinating technical events, workshops, and student initiatives—while heading the editorial teams for COSMIC 1.0 & 4.0 departmental magazines covering AI/ML research and student innovation.",
      accent: "primary",
      initiatives: [
        "One-year tenure as Head, Event Coordinator — InnovateX",
        "Head, Editorial Board — COSMIC 1.0 & 4.0 Magazines",
        "Letter of Appreciation for event branding & poster design (2024–2025)",
        "Technical workshops, hackathons & department initiatives",
      ],
    },
    {
      id: "technical-speaking",
      organization: "Technical Speaking & Community",
      role: "Speaker & Open Source Contributor",
      affiliation: "MIT Mysore · Mandya University · Open Source Connect India",
      description:
        "Delivered practical hands-on workshops and live demos on Generative AI, prompt engineering, Git/GitHub, and Vercel deployment—reaching 750+ BCA/B.Sc. and 1,500+ engineering students alongside open-source contributions.",
      accent: "secondary",
      initiatives: [
        "Speaker — AI Tools Workshop, Mandya University",
        "Technical Speaker — ARGHYA 1.0 & 2.0, MIT Mysore",
        "Conducted Git, GitHub & Vercel hands-on workshops",
        "Open Source Contributor — Open Source Connect India 2025",
      ],
    },
  ],

  certifications: [
    {
      id: "anthropic-framework",
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "Verified Credential",
      credentialNote: "AI frameworks, foundations, and practical AI concepts.",
    },
    {
      id: "anthropic-subagents",
      title: "Introduction to Subagents",
      issuer: "Anthropic",
      date: "Verified Credential",
      credentialNote: "AI subagents and agent-based workflows.",
    },
    {
      id: "anthropic-capabilities",
      title: "AI Fluency: AI Capabilities & Limitations",
      issuer: "Anthropic",
      date: "Verified Credential",
      credentialNote: "AI capabilities, limitations, and responsible AI use.",
    },
    {
      id: "deloitte-forage",
      title: "Technology Job Simulation",
      issuer: "Deloitte (Forage)",
      date: "Verified Credential",
      credentialNote: "Coding and software development simulation.",
    },
    {
      id: "ai-for-techies",
      title: "Python Using AI Workshop",
      issuer: "AI for Techies",
      date: "Verified Credential",
      credentialNote: "Python, AI-assisted coding, debugging, and visualization.",
    },
  ],

  achievements: [
    {
      id: "innovotsava-2026",
      title: "1st Prize — Innovotsava 2026",
      event: "Discovery Day · MIT Mysore",
      description:
        "Awarded 1st Prize for Pragna Vistara, an AI-powered educational platform recognized for innovation and practical impact.",
      highlight: "Winner",
    },
    {
      id: "autown-2025",
      title: "3rd Place — AUTOWN'25",
      event: "AACE (AI&ML Track) · BITS Pilani, Hyderabad",
      description:
        "Recognized for Cart Engine AI, an Agentic AI-powered e-commerce platform built with automated, intelligent workflows.",
      highlight: "Podium",
    },
    {
      id: "sparkverse-2026",
      title: "Runner-Up — SPARKVERSE+ 2026",
      event: "Healthcare Domain · MIT Mysore",
      description:
        "Developed a technology-driven solution addressing a real-world healthcare challenge.",
      highlight: "Runner-Up",
    },
    {
      id: "letter-of-appreciation",
      title: "Letter of Appreciation",
      event: "Dept. of CSE–AI&ML · MIT Mysore (2024–2025)",
      description:
        "Recognized for creative contributions to departmental event branding and poster design.",
    },
    {
      id: "ml-quiz",
      title: "7th Place — Machine Learning Quiz",
      event: "Competition Recognition",
      description:
        "Demonstrated strong foundational knowledge in Machine Learning, AI, and related concepts.",
    },
  ],

  /**
   * Achievements & Moments Gallery.
   * Drop any .jpg / .jpeg / .png / .webp / .avif files into /public/gallery/ — they
   * appear automatically in the auto-scrolling strip.
   * Optionally add entries below to override titles, captions, tags, or dates:
   * { src: "/gallery/innovotsava.jpg", title: "Innovotsava 2026", caption: "1st Prize for Pragna Vistara", tag: "Award", date: "2026" }
   */
  gallery: [],

  contact: {
    headline: "Let's Build Something Meaningful Together.",
    description:
      "Have an idea, project, internship, collaboration opportunity, or simply want to connect? I'd be happy to hear from you.",
  },
};
