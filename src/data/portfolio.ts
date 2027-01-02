import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Centralized portfolio configuration.
 * Populated directly from Skanda M Rao's resume (Dec 2026) and provided details.
 * Update github / linkedin / instagram / siteUrl below when ready.
 */
export const portfolioConfig: PortfolioConfig = {
  brand: {
    monogram: "SKMR",
    fullName: "Skanda M Rao",
    footerTagline: "Curiosity. Creativity. Code. Continuous Growth.",
  },

  hero: {
    greeting: "Hi, I'm Skanda M Rao.",
    headline: "AI systems, analytics & full-stack software.",
    rotatingRoles: [
      "AI & Machine Learning Engineer",
      "Generative & Agentic AI Builder",
      "BI & Data Analytics Intern",
      "Full-Stack Software Developer",
      "Technical Speaker & Student Leader",
    ],
    description:
      "Computer Science undergraduate (AI & ML) at Maharaja Institute of Technology Mysore and BI Intern at ABB. I build applied GenAI tools, multi-agent backends, dashboards, and clean web interfaces.",
    currentFocus: "BI & Data Analytics Intern at ABB · Building AI Systems",
    showAvailabilityBadge: true,
    // Add your photo at public/images/profile.jpg and set "/images/profile.jpg" below.
    profileImage: "/images/profile.jpg",
  },

  about: {
    whoIAm:
      "Final-year-track Computer Science student in AI & ML at Maharaja Institute of Technology Mysore (2023–2027), currently interning in Business Intelligence & Data Analytics at ABB. Across five internships, hackathons, and university workshops, I've focused on building LLM apps, agentic backends, dashboards, and interfaces that hold up under real use.",
    whatIDo: [
      "Build Generative AI, Agentic AI, RAG, and LLM-powered applications.",
      "Develop full-stack web apps using React, Next.js, TypeScript, and FastAPI.",
      "Analyze data and build BI dashboards using Power BI, Excel, DAX, and SQL.",
      "Lead student initiatives, editorial teams, and technical workshops.",
      "Deliver hands-on sessions on AI tools, Git/GitHub, and modern workflows.",
    ],
    whatDrivesMe:
      "I care about work that actually ships and solves a concrete problem—whether that is an offline-first AI learning platform, a clean KPI dashboard, or a hands-on workshop helping students deploy their first app.",
    education: {
      degree: "B.E. – Computer Science and Engineering",
      specialization: "Artificial Intelligence and Machine Learning",
      department: "Department of CSE–AI&ML",
      institution: "Maharaja Institute of Technology Mysore",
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
      subtitle: "1st Prize — Innovotsava 2026, Maharaja Institute of Technology Mysore · 2026",
      categoryLabel: "Generative AI / EdTech Platform",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "AI-powered learning platform for Classes 9–12 with conceptual answer evaluation, misconception detection, and offline-first support.",
      fullDescription:
        "Built an AI-powered learning platform for Classes 9–12 featuring conceptual answer evaluation, misconception detection, and personalized learning support. Implemented with React, FastAPI, IndexedDB, and Gemini AI with offline-first learning capabilities. Awarded 1st Prize at Innovotsava 2026 – Discovery Day, Maharaja Institute of Technology Mysore.",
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
      title: "CARTENGINE AI",
      subtitle: "3rd Place — AUTOWN'25, BITS Pilani Hyderabad · Agentic E-Commerce",
      categoryLabel: "Agentic AI / Full-Stack E-Commerce",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "Production-ready agentic e-commerce platform with RBAC authentication, 50+ AI shopping tools, voice search, SSE chat streaming, and analytics.",
      fullDescription:
        "Full-stack AI-powered e-commerce platform with Customer and Administrator role-based access control. Features a Gemini-powered shopping assistant backed by 50+ agent tools (product search, budget recommendations, 4-item comparison, wishlists, reviews, coupons, real-time order tracking & cancellation), voice search, GZip-compressed FastAPI endpoints, SSE streaming, SQLite WAL mode with strategic indexes, and an admin analytics dashboard.",
      problemOrPurpose:
        "Demonstrates how multi-tool AI agents can handle real end-to-end commerce workflows—from discovery and checkout to seller management and live inventory analytics.",
      tags: ["FastAPI", "Gemini AI", "SQLite WAL", "RBAC", "SSE", "Voice Search"],
      visualVariant: "cart",
      screenshots: [],
      githubUrl:
        "https://github.com/Skandamrao/CARTENGINE-AI---Next-Gen-Agentic-E-Commerce",
      liveDemoUrl: "",
    },
    {
      id: "vibe-to-code-logic-visualizer",
      title: "Vibe-To-Code Logic Visualizer",
      subtitle: "AST Flowchart Engine · Code Tutor · Sandboxed Debugger",
      categoryLabel: "Generative AI / Developer Tool",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "Turns source code and entire repositories into live Mermaid.js flowcharts, plain-English explanations, sandboxed diagnostics, and RAG chat.",
      fullDescription:
        "Built with React 19, Vite 7, Tailwind CSS v4, FastAPI, Tree-sitter, SQLite, and Google Gemini (gemini-2.0-flash & gemini-embedding-001). Includes a Live Code Studio (400 ms debounced parallel AST + AI pipeline with TTLCache), isolated 5s Python/C++ sandbox with stdin support, Architecture Map & circular-dependency detector, RAG Workspace Chat (Ctrl+J), vulnerability scanner, API explorer, and snapshot-backed AI refactoring with offline static fallbacks.",
      problemOrPurpose:
        "Eliminates the friction of tracing nested logic, cryptic stack traces, and unfamiliar repositories—with zero-failure static fallbacks when AI keys are unavailable.",
      tags: ["React 19", "FastAPI", "Mermaid.js", "Tree-sitter", "Gemini AI", "RAG"],
      visualVariant: "logic",
      screenshots: [],
      githubUrl: "https://github.com/Skandamrao/Vibe-to-Code",
      liveDemoUrl: "",
    },
    {
      id: "nammamysuru-ai",
      title: "NammaMysuru.ai",
      subtitle: "Multilingual AI Tourism Companion for Mysuru",
      categoryLabel: "Generative AI / Full-Stack Web App",
      filterCategories: ["Artificial Intelligence", "Generative AI", "Web Development"],
      status: "Completed",
      featured: true,
      shortDescription:
        "Full-stack AI travel guide for Mysuru featuring streaming Gemini chat in English, Kannada, and Hindi with live Open-Meteo weather tools.",
      fullDescription:
        "Built with React 18, TypeScript, Vite, Tailwind CSS, Express 5, Drizzle ORM, SQLite, and Gemini 2.5 Flash Lite over Server-Sent Events (SSE). Supports automatic script-aware detection across English, Kannada, and Hindi, live weather/time function calls via Open-Meteo geocoding, curated tourist spots & restaurant directories, emergency helplines, and localized offline fallbacks.",
      problemOrPurpose:
        "Brings local attractions, dining, live weather, and emergency helplines into one fast multilingual guide tailored for visitors to Mysuru.",
      tags: ["React", "TypeScript", "Express 5", "Gemini 2.5", "Drizzle", "SQLite"],
      visualVariant: "nammy",
      screenshots: [],
      githubUrl: "https://github.com/Skandamrao/NammaMysuru.ai",
      liveDemoUrl: "",
    },
    {
      id: "traffic-sign-classification",
      title: "German Traffic Sign Classification",
      subtitle: "PyTorch CNN · 97.10% Test Accuracy · FastAPI & Docker",
      categoryLabel: "Computer Vision / Deep Learning",
      filterCategories: ["Artificial Intelligence", "Machine Learning"],
      status: "Completed",
      shortDescription:
        "3-layer PyTorch CNN achieving 97.10% test accuracy across 43 GTSRB classes, served via a Dockerized FastAPI inference server with unit tests.",
      fullDescription:
        "Implements a 3-layer Convolutional Neural Network (32 → 64 → 128 filters, 512-unit dense layer, 43 output classes) trained on the German Traffic Sign Recognition Benchmark (GTSRB) achieving 97.10% overall accuracy (100% on Stop, No Entry, Yield, and Keep Left). Includes evaluation reporting, CLI prediction scripts, a FastAPI REST API (/health, /predict), Dockerfile, and pytest unit tests.",
      problemOrPurpose:
        "Moves computer vision beyond a notebook—packaging an accurate PyTorch classifier into a reproducible, tested, containerized REST service.",
      tags: ["PyTorch", "OpenCV", "FastAPI", "Docker", "pytest", "GTSRB"],
      visualVariant: "traffic",
      screenshots: [],
      githubUrl:
        "https://github.com/Skandamrao/Optimized_German-Traffic-Sign-Classification",
      liveDemoUrl: "",
    },
    {
      id: "ecommerce-review-intelligence",
      title: "E-Commerce Review Intelligence",
      subtitle: "NLP Sentiment Analytics · BERT & Logistic Regression",
      categoryLabel: "NLP / Machine Learning",
      filterCategories: ["Artificial Intelligence", "Machine Learning"],
      status: "Completed",
      shortDescription:
        "End-to-end sentiment & aspect-based analytics pipeline comparing TF-IDF Logistic Regression vs. BERT, with Streamlit dashboard and FastAPI server.",
      fullDescription:
        "Modular NLP pipeline featuring text cleaning (URL/HTML removal, emoji mapping, spaCy lemmatization), dual feature engineering (TF-IDF unigrams/bigrams and BERT tokenization), model comparison (Logistic Regression baseline vs. bert-base-uncased), aspect-based extraction across delivery/quality/price/service/packaging, automated business-insight generation, an interactive Streamlit dashboard, and a FastAPI prediction endpoint.",
      problemOrPurpose:
        "Turns unstructured customer reviews into measurable aspect-level KPIs and actionable product decisions.",
      tags: ["BERT", "spaCy", "Scikit-learn", "FastAPI", "Streamlit", "NLP"],
      visualVariant: "sentiment",
      screenshots: [],
      githubUrl:
        "https://github.com/Skandamrao/E-Commerce-Review-Intelligence-Sentiment-Analytics-System",
      liveDemoUrl: "",
    },
    {
      id: "family-expense-agent",
      title: "Family Expense Agent",
      subtitle: "AI Budgeting & Expense Tracking Agent",
      categoryLabel: "Agentic AI / Personal Finance",
      filterCategories: ["Artificial Intelligence", "Generative AI"],
      status: "Completed",
      shortDescription:
        "Agentic expense tracking and budgeting assistant designed to organize household spending and simplify financial visibility.",
      fullDescription:
        "An improved agent-based application for tracking, categorizing, and reviewing family expenses. Visit the GitHub repository for source code and implementation details.",
      problemOrPurpose:
        "Reduces manual effort in logging household expenses and reviewing spending patterns through an intelligent agent workflow.",
      tags: ["Python", "AI Agents", "Automation", "Finance"],
      visualVariant: "expense",
      screenshots: [],
      githubUrl: "https://github.com/Skandamrao/Improved_Family_Expense_Agent",
      liveDemoUrl: "",
    },
    {
      id: "wine-quality-classification",
      title: "Wine Quality Classification",
      subtitle: "Scikit-learn · 1,599 Samples · 4-Model Benchmark",
      categoryLabel: "Machine Learning / Data Science",
      filterCategories: ["Machine Learning"],
      status: "Completed",
      shortDescription:
        "Binary classification benchmark on the Portuguese Red Wine dataset comparing Logistic Regression, Linear/RBF SVM, and Random Forest with PCA.",
      fullDescription:
        "Analyzes 1,599 clean red wine records across 11 physicochemical features (alcohol, volatile acidity, sulfates, pH, etc.) with EDA visualizations, leak-free train-only StandardScaler preprocessing, PCA dimensionality reduction (11D → 4D), Random Forest feature importance, and evaluation across Accuracy, Precision, Recall, and F1-Score for four classifiers.",
      problemOrPurpose:
        "Demonstrates disciplined tabular ML workflow design—from exploratory analysis and leakage prevention to fair multi-model comparison.",
      tags: ["Scikit-learn", "PCA", "Random Forest", "SVM", "Pandas", "Seaborn"],
      visualVariant: "wine",
      screenshots: [],
      githubUrl:
        "https://github.com/Skandamrao/Wine_Quality_Classification_Model",
      liveDemoUrl: "",
    },
    {
      id: "fruit-classification-cnn",
      title: "Optimized Fruit Classification CNN",
      subtitle: "TensorFlow / Keras · 100 Fruit Classes",
      categoryLabel: "Computer Vision / Deep Learning",
      filterCategories: ["Artificial Intelligence", "Machine Learning"],
      status: "Completed",
      shortDescription:
        "Custom TensorFlow/Keras CNN classifying 100 fruit varieties using tf.data AUTOTUNE prefetching, augmentation, dropout, and adaptive LR.",
      fullDescription:
        "Custom-built Convolutional Neural Network targeting 100 distinct fruit classes. Uses random flip/rotation augmentation for generalization, tf.data.AUTOTUNE prefetching for high-throughput training, dropout regularization, Early Stopping, and adaptive learning rate reduction. Includes both standalone train.py and a step-by-step Jupyter notebook.",
      problemOrPurpose:
        "Applies practical deep learning optimization patterns to high-class-count image classification.",
      tags: ["TensorFlow", "Keras", "CNN", "tf.data", "Python"],
      visualVariant: "fruit",
      screenshots: [],
      githubUrl:
        "https://github.com/Skandamrao/Fruit_Classification_Optimized_Model",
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
      role: "Event Coordinator & Editorial Board Member",
      affiliation: "Department of CSE–AI&ML, Maharaja Institute of Technology Mysore",
      description:
        "Led a one-year tenure planning and coordinating technical events, workshops, and student initiatives—while serving on the student–faculty Editorial Boards for COSMIC Vol. 1 (Jan 2025) and COSMIC 4.0 (Jun 2026), contributing original writing, poetry, and photography.",
      accent: "primary",
      initiatives: [
        "One-year tenure as Head, Event Coordinator — InnovateX",
        "Editorial Board Member — COSMIC Vol. 1 & 4.0 Magazines",
        "Letter of Appreciation for event branding & poster design (2024–2025)",
        "Technical workshops, hackathons & department initiatives",
      ],
    },
    {
      id: "technical-speaking",
      organization: "Technical Speaking & Community",
      role: "Speaker & Open Source Contributor",
      affiliation: "Maharaja Institute of Technology Mysore · Mandya University · Open Source Connect India",
      description:
        "Delivered practical hands-on workshops and live demos on Generative AI, prompt engineering, Git/GitHub, and Vercel deployment—reaching 750+ BCA/B.Sc. and 1,500+ engineering students alongside open-source contributions.",
      accent: "secondary",
      initiatives: [
        "Speaker — AI Tools Workshop, Mandya University",
        "Technical Speaker — ARGHYA 1.0 & 2.0, Maharaja Institute of Technology Mysore",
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
      event: "Discovery Day · Maharaja Institute of Technology Mysore",
      description:
        "Awarded 1st Prize for Pragna Vistara, an AI-powered educational platform recognized for innovation and practical impact.",
      highlight: "Winner",
      projectSlug: "pragna-vistara",
    },
    {
      id: "autown-2025",
      title: "3rd Place — AUTOWN'25",
      event: "AACE (AI&ML Track) · BITS Pilani, Hyderabad",
      description:
        "Recognized for Cart Engine AI, an Agentic AI-powered e-commerce platform built with automated, intelligent workflows.",
      highlight: "Podium",
      projectSlug: "cart-engine-ai",
    },
    {
      id: "sparkverse-2026",
      title: "Runner-Up — SPARKVERSE+ 2026",
      event: "Healthcare Domain · Maharaja Institute of Technology Mysore",
      description:
        "Developed a technology-driven solution addressing a real-world healthcare challenge.",
      highlight: "Runner-Up",
    },
    {
      id: "letter-of-appreciation",
      title: "Letter of Appreciation",
      event: "Dept. of CSE–AI&ML · Maharaja Institute of Technology Mysore (2024–2025)",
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
   * { src: "/gallery/innovotsava.webp", title: "Innovotsava 2026", caption: "1st Prize for Pragna Vistara", tag: "Award", date: "2026" }
   */
  gallery: [
    {
      src: "/gallery/set1-01-letter-of-appreciation.webp",
      title: "Letter of Appreciation — Maharaja Institute of Technology Mysore",
      caption: "Recognized by Dept. of CSE–AI&ML for event branding & poster design.",
      tag: "Recognition",
      date: "2024–25",
    },
    {
      src: "/gallery/set1-02-git-github-workshop.webp",
      title: "Open Source Workshop — Git & GitHub",
      caption: "Hands-on version control session with the InnovateX team & faculty at Maharaja Institute of Technology Mysore.",
      tag: "Workshop",
      date: "Mysuru",
    },
    {
      src: "/gallery/set1-03-iisc-open-day-2025.webp",
      title: "IISc Open Day 2025",
      caption: "Visiting the Indian Institute of Science, Bengaluru.",
      tag: "Visit",
      date: "2025",
    },
    {
      src: "/gallery/set1-04-arivu-classroom-session.webp",
      title: "ARIVU Youth Outreach Session",
      caption: "Interacting with students at Government High School, Naguvanahalli.",
      tag: "Outreach",
      date: "ARIVU",
    },
    {
      src: "/gallery/set1-05-arivu-youth-programme.webp",
      title: "ARIVU — Youth Programme",
      caption: "CSE–AI&ML student outreach team representing Maharaja Institute of Technology Mysore.",
      tag: "Community",
      date: "ARIVU",
    },
    {
      src: "/gallery/set1-06-arivu-school-team.webp",
      title: "Govt. High School, Naguvanahalli",
      caption: "ARIVU team with school leadership following the outreach programme.",
      tag: "Outreach",
      date: "ARIVU",
    },
    {
      src: "/gallery/set1-07-cosmic-principal-launch.webp",
      title: "COSMIC Magazine — Principal Review",
      caption: "Presenting the departmental magazine to Maharaja Institute of Technology Mysore Principal.",
      tag: "Editorial",
      date: "COSMIC",
    },
    {
      src: "/gallery/set1-08-cosmic-president-launch.webp",
      title: "COSMIC Magazine — Leadership Visit",
      caption: "Presenting COSMIC to Dr. Murali S, President, Maharaja Education Trust.",
      tag: "Editorial",
      date: "COSMIC",
    },
    {
      src: "/gallery/set1-09-cosmic-editorial-team.webp",
      title: "COSMIC Editorial Team",
      caption: "Department of CSE–AI&ML editorial & faculty team with published copies.",
      tag: "Editorial",
      date: "COSMIC",
    },
    {
      src: "/gallery/set1-10-devfest-mangalore-2024.webp",
      title: "DevFest Mangalore 2024",
      caption: "Attending Google Developer Groups DevFest Mangalore.",
      tag: "Community",
      date: "2024",
    },
    {
      src: "/gallery/set2-01-arivu-students.webp",
      title: "ARIVU School Visit",
      caption: "Group photo with school students and faculty during community outreach.",
      tag: "Outreach",
      date: "ARIVU",
    },
    {
      src: "/gallery/set2-02-ai-workshop-hall.webp",
      title: "AI Tools & Prompt Engineering Workshop",
      caption: "Delivering an interactive workshop session to students.",
      tag: "Speaker",
      date: "Workshop",
    },
    {
      src: "/gallery/set2-03-ai-workshop-podium.webp",
      title: "AI Tools Workshop — Live Session",
      caption: "Walking students through practical generative AI workflows from the podium.",
      tag: "Speaker",
      date: "Workshop",
    },
    {
      src: "/gallery/set2-04-stage-plaque.webp",
      title: "Appreciation Plaque Presentation",
      caption: "Receiving a framed token of appreciation on stage at Maharaja Institute of Technology Mysore.",
      tag: "Recognition",
      date: "Mysuru",
    },
    {
      src: "/gallery/set2-05-department-letter.webp",
      title: "Department Appreciation Letter",
      caption: "Honored by Dept. of CSE–AI&ML leadership at Maharaja Institute of Technology Mysore.",
      tag: "Recognition",
      date: "Mysuru",
    },
    {
      src: "/gallery/set2-06-sap-inside-track-blr.webp",
      title: "SAP Inside Track Bengaluru",
      caption: "Attending #sitBLR — Academia Track, Bengaluru.",
      tag: "Event",
      date: "2025",
    },
    {
      src: "/gallery/set3-01-hackathon-build.webp",
      title: "Hackathon Build Session",
      caption: "Focused sprint inside the lab building prototypes with the team.",
      tag: "Hackathon",
      date: "2026",
    },
    {
      src: "/gallery/set3-02-build-wall.webp",
      title: "Build — Developer Event",
      caption: "Attending a developer conference and hands-on build session.",
      tag: "Event",
      date: "2026",
    },
    {
      src: "/gallery/set3-03-team-alpha-lab.webp",
      title: "Team ALPHA — Build Sprint",
      caption: "Collaborating across code, architecture, and live testing.",
      tag: "Hackathon",
      date: "2026",
    },
    {
      src: "/gallery/set3-04-hack4hire-2026.webp",
      title: "HACK 4 HIRE 2026",
      caption: "Receiving the trophy on stage at Maharaja Institute of Technology Mysore.",
      tag: "Award",
      date: "2026",
    },
    {
      src: "/gallery/set3-05-induction-speaker.webp",
      title: "Induction Program 2026 — Speaker",
      caption: "Delivering a live technical demo to incoming engineering students.",
      tag: "Speaker",
      date: "2026",
    },
    {
      src: "/gallery/set3-06-induction-hall.webp",
      title: "Induction Program 2026 — Session",
      caption: "Addressing the full student hall at Maharaja Institute of Technology Mysore.",
      tag: "Speaker",
      date: "2026",
    },
    {
      src: "/gallery/set3-07-arghya-2-collage.webp",
      title: "ARGHYA 2.0 — Hack to Vibe",
      caption: "Event highlights from Maharaja Institute of Technology Mysore CSE–AI&ML × InnovateX.",
      tag: "Event",
      date: "ARGHYA",
    },
    {
      src: "/gallery/set3-08-visionx-2026.webp",
      title: "VISIONX 2026",
      caption: "Event highlights from VISIONX 2026 by CSE–AI&ML & InnovateX.",
      tag: "Leadership",
      date: "2026",
    },
    {
      src: "/gallery/set3-09-forge-git-workshop.webp",
      title: "FORGE — Git & GitHub Workshop",
      caption: "Hands-on Git & GitHub workshop highlights with students.",
      tag: "Workshop",
      date: "FORGE",
    },
    {
      src: "/gallery/set3-10-edtech-pitch.webp",
      title: "Pitching Pragna Vistara",
      caption: "Presenting the problem statement, customer segments & market opportunity.",
      tag: "Pitch",
      date: "2026",
    },
    {
      src: "/gallery/set3-11-sparkverse-runner-up.webp",
      title: "SPARKVERSE+ 2026 — Runner-Up",
      caption: "Awarded Runner-Up recognition on stage in the Healthcare domain.",
      tag: "Award",
      date: "2026",
    },
    {
      src: "/gallery/set3-12-amadeus-visit.webp",
      title: "Amadeus Office Visit",
      caption: "Industry visit and exposure at Amadeus.",
      tag: "Visit",
      date: "Industry",
    },
    {
      src: "/gallery/set3-13-aws-20-event.webp",
      title: "AWS 20",
      caption: "Attending the AWS 20 developer event.",
      tag: "Event",
      date: "AWS",
    },
    {
      src: "/gallery/set3-14-campus-team.webp",
      title: "Event Team Group Photo",
      caption: "With student peers and organizers following a campus tech event.",
      tag: "Community",
      date: "Campus",
    },
    {
      src: "/gallery/set4-01-autown25-award.webp",
      title: "AUTOWN'25 Trophy Presentation",
      caption: "Receiving the 3rd Place award on stage at BITS Pilani Hyderabad.",
      tag: "Award",
      date: "Feb 2026",
    },
    {
      src: "/gallery/set4-02-autown25-winners.webp",
      title: "3rd Place — AUTOWN'25 AACE",
      caption: "Team Maharaja Institute of Technology Mysore holding trophy & certificates for Cart Engine AI.",
      tag: "BITS Pilani",
      date: "Feb 2026",
    },
    {
      src: "/gallery/set4-03-cartengine-live-demo.webp",
      title: "CARTENGINE AI — Architecture Demo",
      caption: "Dual-screen live demo and system architecture walkthrough at AUTOWN'25.",
      tag: "Demo",
      date: "Feb 2026",
    },
    {
      src: "/gallery/set4-04-bits-pilani-team.webp",
      title: "BITS Pilani Hyderabad — AUTOWN'25",
      caption: "Team at the AACE event backdrop (16–17 Feb 2026).",
      tag: "Event",
      date: "Feb 2026",
    },
    {
      src: "/gallery/set4-05-arivu-intro-tech.webp",
      title: "ARIVU — Introduction to Technology",
      caption: "Teaching technology fundamentals at Government High School, Naguvanahalli.",
      tag: "Outreach",
      date: "ARIVU",
    },
  ],

  contact: {
    headline: "Let's work together.",
    description:
      "Open to software, AI/ML, and analytics opportunities, project collaborations, and speaking invitations. Send a message or reach out directly via email.",
  },
};
