/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { 
  Code, Server, Database, Cloud, Activity, Lock, 
  Shield, Key, Paintbrush, Layout, Smartphone, 
  Gamepad, Box, Layers, Play, Building, Map, Pickaxe, 
  Leaf, Dna, TestTube, Cross, Settings, PenTool, Zap, 
  Palette, Wrench, FolderCog, ArrowLeft, Send, ExternalLink, GitBranch,
  Briefcase, Rocket, Terminal, Monitor, Plus, Trash2, X, Type, Sparkles, Bot
} from 'lucide-react';

export const Github = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const Linkedin = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const templates = {
  web: {
    heroSubtitles: ["I build things for the web.", "Crafting pixel-perfect web experiences.", "Turning complex ideas into interactive reality.", "Architecting the future of digital interaction.", "Engineering seamless digital journeys."],
    taglines: ["Building exceptional digital experiences from front to back.", "Full-Stack Engineer with a passion for scalable systems.", "Developing modern web solutions with precision and flair.", "Bridging the gap between robust logic and beautiful design.", "Creating performant applications for the modern web."],
    abouts: ["I'm a passionate software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products. I enjoy bridging the gap between engineering and design.", "With a strong foundation in both frontend and backend technologies, I thrive on solving complex technical challenges. My approach combines clean code with intuitive user experiences to deliver products that make a real impact.", "I am a developer who believes in the power of the open web. My journey in tech is driven by curiosity and a commitment to continuous learning, always striving to stay at the forefront of modern development practices."],
    skills: [
      { category: "Frontend", icon: "Layout", items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux", "Framer Motion"] },
      { category: "Backend", icon: "Server", items: ["Node.js", "Express", "Python", "Django", "GraphQL", "REST APIs"] },
      { category: "Database", icon: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase"] },
      { category: "DevOps & Tools", icon: "Cloud", items: ["Docker", "AWS", "Git", "GitHub Actions", "Vercel", "Linux"] }
    ],
    projects: [
      { title: "E-Commerce OS", description: "A comprehensive headless e-commerce platform built with modern web technologies. Features include real-time inventory management, payment processing integration, and an intuitive admin dashboard.", tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe"], live: "#", github: "#", color: "from-blue-600 to-indigo-700" },
      { title: "TaskFlow Pro", description: "A collaborative project management tool designed for agile teams. Includes real-time updates, kanban boards, role-based access control, and automated progress tracking.", tech: ["React", "Firebase", "Tailwind CSS", "Redux"], live: "#", github: "#", color: "from-emerald-600 to-teal-700" }
    ]
  },
  data: {
    heroSubtitles: ["I find patterns in big chaos.", "Unlocking insights through data science.", "Turning raw numbers into strategic intelligence.", "Decoding the language of big data.", "Engineering the future with predictive analytics."],
    taglines: ["Data Scientist transforming raw data into actionable intelligence.", "Architecting predictive models for real-world impact.", "Statistical analyst dedicated to data-driven decision making.", "Leveraging machine learning to solve unstructured problems.", "Designing complex data pipelines for high-velocity environments."],
    abouts: ["I'm a data scientist specializing in building predictive models and data-driven solutions. I leverage machine learning and statistical analysis to solve unstructured problems and turn complex data into actionable insights.", "My passion lies in finding the signal in the noise. I combine mathematical rigor with creative problem-solving to help organizations make smarter, faster decisions based on hard evidence.", "Dedicated to the ethical application of AI, I work at the intersection of data engineering and research. I'm constantly exploring new ways to make complex datasets accessible and meaningful."],
    skills: [
      { category: "Machine Learning", icon: "Activity", items: ["TensorFlow", "PyTorch", "Scikit-Learn", "XGBoost", "Deep Learning"] },
      { category: "Data Engineering", icon: "Database", items: ["SQL", "Spark", "Airflow", "Hadoop", "Snowflake", "ETL"] },
      { category: "Analysis", icon: "Terminal", items: ["Pandas", "NumPy", "Jupyter", "R", "Statsmodels"] },
      { category: "Visualization", icon: "Monitor", items: ["Tableau", "PowerBI", "Matplotlib", "D3.js", "Seaborn"] }
    ],
    projects: [
      { title: "Predictive Analytics Engine", description: "A system that predicts market trends using advanced time-series forecasting and ensemble models.", tech: ["Python", "TensorFlow", "Pandas"], live: "#", github: "#", color: "from-amber-500 to-orange-600" },
      { title: "Network Intrusion Detector", description: "Real-time anomaly detection system using unsupervised learning to identify potential security breaches.", tech: ["PyTorch", "Kafka", "scikit-learn"], live: "#", github: "#", color: "from-red-500 to-rose-600" }
    ]
  },
  cyber: {
    heroSubtitles: ["I secure the digital frontier.", "Defending complex networks from modern threats.", "Securing data in an insecure world.", "The shield between you and the cyber-threat.", "Engineering resilience in digital ecosystems."],
    taglines: ["Cybersecurity Analyst specializing in threat detection and zero-trust.", "Protecting critical infrastructure through advanced offensive security.", "Security architect focused on identity and access management.", "Incident responder dedicated to rapid threat mitigation.", "Pentester uncovering vulnerabilities before they're exploited."],
    abouts: ["I work defensively to secure networks, applications, and endpoints against sophisticated cyber threats. My background involves penetration testing, security auditing, and implementing robust incident response protocols.", "My mission is to stay one step ahead of adversaries. I combine deep technical knowledge of network protocols with a strategic mindset to build truly resilient organizations.", "I believe security is a mindset, not just a set of tools. I focus on building systems that are secure by design, ensuring that user data and privacy are protected at every layer of the stack."],
    skills: [
      { category: "Offensive", icon: "Lock", items: ["Penetration Testing", "Metasploit", "Burp Suite", "Kali Linux"] },
      { category: "Defensive", icon: "Shield", items: ["SIEM (Splunk)", "Firewalls", "IDS/IPS", "Endpoint Security"] },
      { category: "Cryptography", icon: "Key", items: ["PKI", "TLS/SSL", "AES", "Hash Functions"] },
      { category: "Compliance", icon: "Shield", items: ["ISO 27001", "NIST", "GDPR", "SOC 2"] }
    ],
    projects: [
      { title: "Zero-Trust Architecture", description: "Redesigned corporate network enforcing zero-trust principles across all endpoints.", tech: ["Cisco", "Palo Alto", "Okta"], live: "#", github: "#", color: "from-slate-700 to-slate-900" },
      { title: "Incident Auto-Responder", description: "SIEM integration for automated isolation of compromised hosts in real-time.", tech: ["Splunk", "Python", "AWS"], live: "#", github: "#", color: "from-red-600 to-rose-700" }
    ]
  },
  design: {
    heroSubtitles: ["I design intuitive experiences.", "Shaping the way people interact with tech.", "Pixel-perfect design with a human touch.", "Crafting beauty from complex functionality.", "Creating interfaces that feel like second nature."],
    taglines: ["UI/UX Designer creating pixel-perfect, human-centric interfaces.", "Product Designer bridging the gap between user needs and business goals.", "Visual storyteller dedicated to accessible and elegant design.", "Interaction designer focused on motion and micro-interactions.", "UX Architect structuring complex information for clarity."],
    abouts: ["I bridge the gap between human behavior and digital interfaces. My design philosophy is rooted in empathy, accessibility, and clean aesthetics, taking products from initial wireframes to high-fidelity prototypes.", "I believe great design is invisible. I focus on creating seamless experiences that guide users naturally toward their goals, using research and data to inform every pixel I place.", "Design is more than just making things look pretty—it's about making them work better for everyone. I'm dedicated to building inclusive products that are as usable as they are beautiful."],
    skills: [
      { category: "UI Design", icon: "Paintbrush", items: ["Figma", "Sketch", "Adobe XD", "Framer"] },
      { category: "UX Research", icon: "Layout", items: ["User Interviews", "Wireframing", "A/B Testing", "Personas"] },
      { category: "Visuals", icon: "Type", items: ["Typography", "Color Theory", "Illustrator", "Photoshop"] },
      { category: "Prototyping", icon: "Smartphone", items: ["InVision", "Protopie", "Origami", "Webflow"] }
    ],
    projects: [
      { title: "Fintech App Redesign", description: "Overhauled the user experience for a mobile banking app with over 1M users.", tech: ["Figma", "Protopie", "User Testing"], live: "#", github: "#", color: "from-pink-400 to-rose-400" },
      { title: "Design System", description: "Created a comprehensive UI kit and design system for a global SaaS brand.", tech: ["Figma", "Storybook", "React UI"], live: "#", github: "#", color: "from-purple-400 to-indigo-400" }
    ]
  },
  mobile: {
    heroSubtitles: ["I build the next generation of mobile experiences.", "Creating fluid mobile apps for iOS and Android.", "Your vision, in the palm of your hand.", "Engineering mobile-first digital journeys.", "Crafting buttery-smooth app interactions."],
    taglines: ["Mobile Engineer focused on performance and UX.", "Native & Cross-platform developer (Swift, Kotlin, React Native).", "Architecting high-performance mobile applications.", "Building accessible and feature-rich mobile products.", "Bridging the gap between mobile platforms and user needs."],
    abouts: ["I specialize in building high-performance mobile applications with a focus on user experience and system efficiency. Whether native or cross-platform, I aim for excellence at every touchpoint.", "My passion lies in creating mobile experiences that feel like second nature. I combine deep technical knowledge of mobile SDKs with a keen eye for design and performance.", "I believe the best apps are those that empower users on the go. My development process prioritizes accessibility, smooth animations, and robust offline capabilities."],
    skills: [
      { category: "Mobile Dev", icon: "Smartphone", items: ["Swift", "Kotlin", "React Native", "Flutter", "Objective-C"] },
      { category: "Architecture", icon: "Layers", items: ["MVVM", "Clean Architecture", "Combine", "Jetpack Compose"] },
      { category: "Tools", icon: "Zap", items: ["Xcode", "Android Studio", "Firebase", "App Store Connect", "TestFlight"] }
    ],
    projects: [
      { title: "FitPulse Mobile", description: "A high-performance fitness tracking app with real-time biometric synchronization and offline-first data management.", tech: ["Swift", "CoreData", "HealthKit"], live: "#", github: "#", color: "from-orange-500 to-red-600" },
      { title: "EcoTravel App", description: "Cross-platform travel assistant focused on sustainable tourism and interactive mapping.", tech: ["React Native", "Google Maps API", "Node.js"], live: "#", github: "#", color: "from-green-500 to-emerald-700" }
    ]
  },
  devops: {
    heroSubtitles: ["Architecting resilient cloud infrastructures.", "Automating the path from code to production.", "Bridging the gap between dev and ops.", "Engineering 99.9% uptime and scalability.", "Securing the modern cloud ecosystem."],
    taglines: ["Cloud Architect expert in AWS, Docker, and Kubernetes.", "SRE dedicated to operational excellence and automation.", "Automation Engineer streamlining CI/CD pipelines.", "Security-first DevOps enthusiast building reliable systems.", "Optimizing infrastructure for the high-velocity cloud."],
    abouts: ["I specialize in creating robust cloud architectures and automating development workflows. My focus is on scalability, security, and maximizing developer productivity through intelligent automation.", "With a background in both software engineering and systems administration, I build bridges between development and operations. I thrive in complex, high-availability environments.", "I believe that reliable infrastructure is the foundation of every great product. I focus on building self-healing systems and lightning-fast CI/CD pipelines."],
    skills: [
      { category: "Cloud & Infrastructure", icon: "Cloud", items: ["AWS", "Azure", "GCP", "Terraform", "CloudFormation"] },
      { category: "Containers & Orchestration", icon: "Box", items: ["Docker", "Kubernetes", "Helm", "ECS", "Fargate"] },
      { category: "CI/CD & Automation", icon: "Activity", items: ["Jenkins", "GitHub Actions", "GitLab CI", "Ansible", "Python"] },
      { category: "Monitoring & Security", icon: "Shield", items: ["Prometheus", "Grafana", "ELK Stack", "Vault", "Snyk"] }
    ],
    projects: [
      { title: "AutoDeploy Cloud", description: "A fully automated infrastructure setup for microservices using Terraform and Kubernetes on AWS.", tech: ["Terraform", "EKS", "AWS"], live: "#", github: "#", color: "from-cyan-500 to-blue-700" },
      { title: "LogGuard Ops", description: "Centralized logging and real-time security monitoring system for enterprise-scale distributed applications.", tech: ["ELK Stack", "Python", "Kubernetes"], live: "#", github: "#", color: "from-slate-700 to-slate-900" }
    ]
  },
  game: {
    heroSubtitles: ["Crafting immersive worlds and interactive stories.", "Bringing pixels to life with code.", "Building the games of tomorrow.", "Engineering interactive experiences.", "Designing the mechanics of play."],
    taglines: ["Game Developer expert in Unity, Unreal Engine, and C++.", "Independent developer focused on gameplay systems and mechanics.", "Technical Artist bridging the gap between art and code.", "Gameplay engineer dedicated to fluid player interaction.", "Architecting complex game loops and AI systems."],
    abouts: ["I am a game developer passionate about creating worlds that players can get lost in. My work focuses on the intersection of tight gameplay mechanics, immersive storytelling, and optimized performance.", "With a deep understanding of game physics and AI, I build systems that bring virtual environments to life. I believe games are the ultimate medium for creative expression.", "My approach to game development is player-centric. I focus on creating intuitive controls and rewarding feedback loops that keep players engaged and coming back for more."],
    skills: [
      { category: "Engines & Tools", icon: "Gamepad", items: ["Unity", "Unreal Engine", "Godot", "Blender", "Maya"] },
      { category: "Languages", icon: "Terminal", items: ["C#", "C++", "HLSL/GLSL", "Lua", "Python"] },
      { category: "Systems", icon: "Activity", items: ["Game AI", "Physics Engine", "Multiplayer/Networking", "Shaders"] }
    ],
    projects: [
      { title: "Neon Drifter", description: "A fast-paced cyber-punk racing game with custom physics and procedural track generation.", tech: ["Unity", "C#", "HLSL"], live: "#", github: "#", color: "from-fuchsia-600 to-indigo-700" },
      { title: "Shadow Tactics", description: "Turn-based strategy game with deep AI-driven tactical elements and custom-built map editor.", tech: ["Unreal Engine", "C++", "Blueprints"], live: "#", github: "#", color: "from-amber-600 to-orange-800" }
    ]
  },
  civil: {
    heroSubtitles: ["Designing the physical world of tomorrow.", "Architecting sustainable urban environments.", "Building the foundations of modern society.", "Engineering precision into every structure.", "Shaping the skyline through innovative design."],
    taglines: ["Civil Engineer specializing in structural integrity and sustainability.", "Project Manager focused on large-scale infrastructure and urban planning.", "Architectural engineer bridging form and function.", "Sustainability consultant for green building initiatives.", "Structural analyst dedicated to safety and efficiency."],
    abouts: ["I am a structural engineer dedicated to building safe, sustainable, and efficient infrastructure. My work involves designing the backbone of our cities, from residential complexes to large-scale transportation systems.", "My passion lies in sustainable urban development. I combine classical engineering principles with modern technology to create structures that serve the community while respecting the environment.", "I believe that great engineering is invisible but essential. I focus on precision, durability, and the long-term impact of the built environment on society."],
    skills: [
      { category: "Design Tools", icon: "PenTool", items: ["AutoCAD", "Revit", "Civil 3D", "SAP2000", "STAAD.Pro"] },
      { category: "Core Expertise", icon: "Map", items: ["Structural Analysis", "Geotechnical Engineering", "Urban Planning", "BIM"] },
      { category: "Field", icon: "Building", items: ["Construction Management", "Surveying", "Material Science", "Safety Standards"] }
    ],
    projects: [
      { title: "Green Bridge Initiative", description: "Structural design for a sustainable, low-carbon emission bridge connecting urban centers.", tech: ["Revit", "SAP2000", "BIM"], live: "#", github: "#", color: "from-emerald-600 to-teal-800" },
      { title: "Urban Sky Complex", description: "Comprehensive structural analysis and project management for a 50-story eco-friendly residential tower.", tech: ["AutoCAD", "STAAD.Pro", "Project Mgmt"], live: "#", github: "#", color: "from-blue-600 to-indigo-800" }
    ]
  },
  bio: {
    heroSubtitles: ["Innovating at the intersection of biology and tech.", "Engineering the future of human health.", "Discovering solutions in the code of life.", "Advancing medicine through computational biology.", "Bridging the gap between laboratory and clinic."],
    taglines: ["Biotechnology Researcher focused on genetic engineering and CRISPR.", "Biomedical Engineer designing next-gen diagnostic tools.", "Bioinformatics specialist unlocking insights from genomic data.", "Healthcare tech innovator dedicated to patient-centric solutions.", "Clinical researcher bridging bench-side science to bedside medicine."],
    abouts: ["I am a biotechnology professional dedicated to improving human health through scientific innovation. My work focuses on leveraging biological systems to solve some of the world's most pressing medical challenges.", "My passion lies at the intersection of data and biology. I use computational tools to analyze complex biological datasets, driving progress in personalized medicine and drug discovery.", "I believe that the next great technological revolution will be biological. I am committed to the ethical advancement of biotech to create a healthier, more resilient future for all."],
    skills: [
      { category: "Research", icon: "TestTube", items: ["Molecular Biology", "CRISPR/Cas9", "Cell Culture", "Protein Engineering"] },
      { category: "Analysis", icon: "Dna", items: ["Genomics", "Proteomics", "Bioinformatics", "R/Bioconductor", "Python"] },
      { category: "Clinical", icon: "Cross", items: ["Diagnostic Dev", "FDA Regulations", "Clinical Trials", "Medical Devices"] }
    ],
    projects: [
      { title: "Genomic Insight Tool", description: "A cloud-based platform for rapid analysis of large-scale genomic datasets for cancer research.", tech: ["Python", "AWS", "Bioinformatics"], live: "#", github: "#", color: "from-indigo-500 to-purple-700" },
      { title: "NeuroSync BioDevice", description: "Design and prototype of a wearable non-invasive neural monitoring system for home-care patients.", tech: ["MATLAB", "Embedded Systems", "Bio-Sensors"], live: "#", github: "#", color: "from-rose-500 to-pink-700" }
    ]
  },
  mech: {
    heroSubtitles: ["Engineering precision in motion.", "Building the robots of tomorrow.", "Designing systems for a physical world.", "Bridging the gap between hardware and software.", "Innovating in mechanical design and automation."],
    taglines: ["Robotics Engineer specializing in autonomous systems and control.", "Mechanical Designer expert in CAD, prototyping, and manufacturing.", "Mechatronics specialist focused on integrated hardware-software systems.", "Automotive engineer dedicated to high-performance vehicle dynamics.", "Hardware developer bringing complex physical products to life."],
    abouts: ["I am a mechanical engineer with a passion for building things that move. My work involves the design, analysis, and prototyping of complex mechanical systems, from robots to industrial machinery.", "I thrive at the intersection of hardware and software. By integrating sensors, actuators, and intelligent control, I build systems that can interact with and adapt to the physical world.", "Precision and reliability are at the core of my design philosophy. I am dedicated to creating mechanical solutions that are as elegant as they are functional."],
    skills: [
      { category: "Design & CAD", icon: "Settings", items: ["SolidWorks", "Fusion 360", "CATIA", "3D Printing", "Simulation"] },
      { category: "Core Expertise", icon: "Zap", items: ["Robotics", "Control Systems", "Thermodynamics", "Materials Science"] },
      { category: "Hardware", icon: "Activity", items: ["Arduino", "Raspberry Pi", "PLCs", "Sensors & Actuators"] }
    ],
    projects: [
      { title: "OmniBot V1", description: "Design and assembly of an autonomous omnidirectional robot for warehouse logistics.", tech: ["SolidWorks", "ROS2", "Python"], live: "#", github: "#", color: "from-slate-600 to-slate-800" },
      { title: "TurboDynamics System", description: "Optimized cooling system for high-performance electric vehicles reducing thermal load by 25%.", tech: ["Ansys", "MATLAB", "Mechanical Design"], live: "#", github: "#", color: "from-blue-700 to-indigo-900" }
    ]
  },
  default: {
    heroSubtitles: ["I solve complex problems.", "Dedicated to impactful innovation.", "Engineering solutions for a better world.", "Bringing strategic vision to technical challenges.", "Translating ideas into scalable results."],
    taglines: ["Professional building impactful and innovative solutions.", "Strategic thinker dedicated to operational excellence.", "Problem solver focused on efficiency and high-quality results.", "Collaborative leader driving technical growth.", "Adaptable specialist with a passion for learning."],
    abouts: ["I am a dedicated professional with a proven track record of delivering high-quality results. I adapt quickly to new challenges and strive to stay at the forefront of my field through continuous growth.", "My approach is rooted in analytical thinking and clear communication. I thrive in collaborative environments where I can leverage my skills to solve real-world problems effectively.", "I believe in the power of persistent improvement. Whether working solo or in a team, I focus on delivering value that exceeds expectations."],
    skills: [
      { category: "Core Expertise", icon: "Zap", items: ["Strategic Planning", "Problem Solving", "Analytics"] },
      { category: "Tools", icon: "Code", items: ["Spreadsheets", "Workflow Automation", "Project Management"] },
      { category: "Management", icon: "Layers", items: ["Agile", "Leadership", "Communication"] }
    ],
    projects: [
      { title: "Process Excellence", description: "Streamlined operational workflows reducing turnaround time by 40% using automation.", tech: ["Analytics", "Strategy", "Automation"], live: "#", github: "#", color: "from-slate-600 to-slate-800" }
    ]
  }
};

export const iconMap = { Code, Server, Database, Cloud, Activity, Lock, Shield, Key, Paintbrush, Layout, Type, Smartphone, Gamepad, Box, Layers, Play, Building, Map, Pickaxe, Leaf, Dna, TestTube, Cross, Settings, PenTool, Zap, Terminal, Monitor, Github, Linkedin, Bot, Sparkles };

export const getIcon = (name) => {
  switch (name) {
    case 'Code': return <Code className="w-5 h-5" />;
    case 'Server': return <Server className="w-5 h-5" />;
    case 'Database': return <Database className="w-5 h-5" />;
    case 'Cloud': return <Cloud className="w-5 h-5" />;
    case 'Activity': return <Activity className="w-5 h-5" />;
    case 'Lock': return <Lock className="w-5 h-5" />;
    case 'Shield': return <Shield className="w-5 h-5" />;
    case 'Key': return <Key className="w-5 h-5" />;
    case 'Paintbrush': return <Paintbrush className="w-5 h-5" />;
    case 'Layout': return <Layout className="w-5 h-5" />;
    case 'Type': return <Type className="w-5 h-5" />;
    case 'Smartphone': return <Smartphone className="w-5 h-5" />;
    case 'Gamepad': return <Gamepad className="w-5 h-5" />;
    case 'Box': return <Box className="w-5 h-5" />;
    case 'Layers': return <Layers className="w-5 h-5" />;
    case 'Play': return <Play className="w-5 h-5" />;
    case 'Building': return <Building className="w-5 h-5" />;
    case 'Map': return <Map className="w-5 h-5" />;
    case 'Pickaxe': return <Pickaxe className="w-5 h-5" />;
    case 'Leaf': return <Leaf className="w-5 h-5" />;
    case 'Dna': return <Dna className="w-5 h-5" />;
    case 'TestTube': return <TestTube className="w-5 h-5" />;
    case 'Cross': return <Cross className="w-5 h-5" />;
    case 'Settings': return <Settings className="w-5 h-5" />;
    case 'PenTool': return <PenTool className="w-5 h-5" />;
    case 'Zap': return <Zap className="w-5 h-5" />;
    case 'Terminal': return <Terminal className="w-5 h-5" />;
    case 'Monitor': return <Monitor className="w-5 h-5" />;
    case 'Github': return <Github className="w-5 h-5" />;
    case 'Linkedin': return <Linkedin className="w-5 h-5" />;
    case 'Bot': return <Bot className="w-5 h-5" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5" />;
    default: return <Zap className="w-5 h-5" />;
  }
};

export const getCategoryIcon = (categoryName) => {
  if (!categoryName) return 'Zap';
  const lower = categoryName.toLowerCase();
  
  if (lower.includes('front') || lower.includes('ui') || lower.includes('ux') || lower.includes('web')) {
    return 'Layout';
  }
  if (lower.includes('back') || lower.includes('server') || lower.includes('api') || lower.includes('node')) {
    return 'Server';
  }
  if (lower.includes('data') || lower.includes('sql') || lower.includes('mongo')) {
    return 'Database';
  }
  if (lower.includes('cloud') || lower.includes('devops') || lower.includes('aws') || lower.includes('docker')) {
    return 'Cloud';
  }
  if (lower.includes('ai') || lower.includes('machine learning') || lower.includes('generative') || lower.includes('prompt')) {
    return 'Bot';
  }
  if (lower.includes('design') || lower.includes('figma') || lower.includes('graphic')) {
    return 'Palette';
  }
  if (lower.includes('mobile') || lower.includes('app') || lower.includes('ios') || lower.includes('android')) {
    return 'Smartphone';
  }
  if (lower.includes('security') || lower.includes('cyber') || lower.includes('auth')) {
    return 'Shield';
  }
  
  return 'Zap';
};

export const generateProfileData = (role) => {
  const r = role.toLowerCase();
  let template = templates.default;
  
  if (r.match(/web|front|back|full stack|software|react|node/)) template = templates.web;
  else if (r.match(/data|machine|ai|python|analytics/)) template = templates.data;
  else if (r.match(/cyber|security|hacker|pentest/)) template = templates.cyber;
  else if (r.match(/design|ui|ux|art|product|visual/)) template = templates.design;
  else if (r.match(/mobile|ios|android|swift|kotlin|react native/)) template = templates.mobile;
  else if (r.match(/devops|cloud|sre|aws|azure|docker|kubernetes|infrastructure/)) template = templates.devops;
  else if (r.match(/game|unity|3d|unreal|graphics/)) template = templates.game;
  else if (r.match(/civil|architecture|structural|construction/)) template = templates.civil;
  else if (r.match(/bio|medical|genetic|health|pharma/)) template = templates.bio;
  else if (r.match(/mech|auto|aero|robotics|hardware|engine/)) template = templates.mech;

  const random = (arr) => arr.at(Math.floor(Math.random() * arr.length));
  
  return {
    heroSubtitle: random(template.heroSubtitles),
    tagline: random(template.taglines),
    about: random(template.abouts),
    aboutSecondary: template.aboutSecondary || "Outside of my core professional work, I'm passionate about exploring new cultures, reading scientific journals, and mentoring junior professionals.",
    skills: template.skills,
    projects: template.projects
  };
};

export const themes = {
  dark: {
    bgApp: '#020617',
    bgCard: '#0f172a',
    bgInput: '#020617',
    bgBorder: '#1e293b',
    textMain: '#f8fafc',
    textMuted: '#94a3b8',
    accentMain: '#6366f1',
    accentHover: '#4f46e5',
    canvasRGB: '99, 102, 241'
  },
  emerald: {
    bgApp: '#022c22',
    bgCard: '#00261c',
    bgInput: '#042f2e',
    bgBorder: '#115e59',
    textMain: '#f0fdfa',
    textMuted: '#5eead4',
    accentMain: '#10b981',
    accentHover: '#059669',
    canvasRGB: '16, 185, 129'
  },
  ocean: {
    bgApp: '#082f49',
    bgCard: '#0c4a6e',
    bgInput: '#0369a1',
    bgBorder: '#0284c7',
    textMain: '#f0f9ff',
    textMuted: '#7dd3fc',
    accentMain: '#0ea5e9',
    accentHover: '#0284c7',
    canvasRGB: '14, 165, 233'
  },
  cyberpunk: {
    bgApp: '#1a0b2e',
    bgCard: '#2d1b4e',
    bgInput: '#3d2568',
    bgBorder: '#ec4899',
    textMain: '#fbcfe8',
    textMuted: '#f472b6',
    accentMain: '#22d3ee',
    accentHover: '#06b6d4',
    canvasRGB: '236, 72, 153'
  }
};

export const ThemeStyles = ({ theme }) => {
  React.useEffect(() => {
    let current = themes.dark;
    if (theme === 'dark') current = themes.dark;
    else if (theme === 'emerald') current = themes.emerald;
    else if (theme === 'ocean') current = themes.ocean;
    else if (theme === 'cyberpunk') current = themes.cyberpunk;

    document.documentElement.style.setProperty('--bg-app', current.bgApp);
    document.documentElement.style.setProperty('--bg-card', current.bgCard);
    document.documentElement.style.setProperty('--bg-input', current.bgInput);
    document.documentElement.style.setProperty('--bg-border', current.bgBorder);
    document.documentElement.style.setProperty('--text-main', current.textMain);
    document.documentElement.style.setProperty('--text-muted', current.textMuted);
    document.documentElement.style.setProperty('--accent-main', current.accentMain);
    document.documentElement.style.setProperty('--accent-hover', current.accentHover);
  }, [theme]);

  return null;
};

export const InputField = ({ label, name, value, type = "text", as = "input", onRegenerate, onChange }) => (
  <div className="flex flex-col gap-1 mb-4 relative group">
    <div className="flex justify-between items-center mb-1">
      <label className="text-sm font-medium theme-text-muted">{label}</label>
      {onRegenerate && (
        <button 
          type="button" 
          onClick={onRegenerate}
          className="text-[10px] font-bold theme-text-accent uppercase tracking-wider flex items-center gap-1 hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Sparkles className="w-2.5 h-2.5" /> Shuffle
        </button>
      )}
    </div>
    {as === "textarea" ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        className="theme-input outline-none border p-3 rounded-lg focus:ring-2 theme-ring-accent w-full min-h-[100px]"
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="theme-input outline-none border p-3 rounded-lg focus:ring-2 theme-ring-accent w-full"
      />
    )}
  </div>
);
