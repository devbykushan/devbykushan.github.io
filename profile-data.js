// ============================================================================
// MY PORTFOLIO CONFIGURATION — Kushan Dewmina (@devbykushan)
// Computer System & Network Engineering | Software Development
// ============================================================================

export const PROFILE_DATA = {
  brandLogo: "Kushan",
  name: "Kushan Dewmina",
  handle: "@devbykushan",
  roles: [
    "Computer Systems & Network Engineer",
    "Software Developer",
    "DevOps & Cloud Infrastructure",
    "POSIX, Java & TypeScript Builder",
  ],
  availabilityText: "Computer System & Network Engineering | Software Development",
  heroBio:
    "Engineering resilient computer systems, enterprise network topologies, and full-stack software applications — bridging low-level POSIX/C infrastructure with modern cloud and web architectures.",
  avatarUrl: "./avatar.jpg",
  initials: "KD",

  metrics: [
    { value: "7+", label: "GitHub Repositories" },
    { value: "Systems", label: "& Network Eng." },
    { value: "Full Stack", label: "Software Dev" },
  ],

  marqueeItems: [
    "Computer Systems Engineering",
    "Network Architecture",
    "Software Development",
    "DevOps & Cloud",
  ],

  // Contact & Links
  email: "nomithakushandewmina@gmail.com",
  location: "Sri Lanka · Available Globally",
  whatsappNumber: "94771234567",
  whatsappMessage: "Hi Kushan! I saw your portfolio and would like to discuss a project.",
  resumeUrl: "#projects",

  socials: [
    { id: "github", name: "GitHub", url: "https://github.com/devbykushan" },
    { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/kushan-dewmina-086191364/" },
    { id: "x", name: "X / Twitter", url: "https://x.com" },
    { id: "globe", name: "GitHub Profile", url: "https://github.com/devbykushan" },
  ],

  // About Section
  about: {
    heading: "Bridging low-level systems & networks with modern software",
    badgeValue: "7+",
    badgeLabel: "Public Repos",
    paragraphs: [
      "I'm Kushan Dewmina (@devbykushan), specializing in Computer System and Network Engineering alongside Full-Stack Software Development.",
      "From designing Multi-Area OSPF enterprise networks and POSIX socket telemetry tools in C to shipping containerized Flask/MySQL applications with Jenkins CI/CD on AWS EC2, I enjoy working across the entire technology stack.",
      "My goal is to build software and infrastructure that are secure, observable, and engineered for real-world performance.",
    ],
    stats: [
      { value: "Systems", label: "C / POSIX / Linux" },
      { value: "Networks", label: "OSPF / VLANs / Security" },
      { value: "Software", label: "TS / Java / Docker" },
    ],
  },

  // Skills (5x2 Grid)
  skills: [
    { name: "C & POSIX", desc: "Sockets, pthreads & UDP telemetry", level: 90, icon: "layers" },
    { name: "Cisco Networking", desc: "OSPF, VLANs, NAT/PAT & L2 Security", level: 92, icon: "globe" },
    { name: "Java", desc: "OOP & enterprise applications", level: 88, icon: "code" },
    { name: "TypeScript & JS", desc: "Modern full-stack web apps", level: 90, icon: "braces" },
    { name: "React & Next.js", desc: "Interactive frontend systems", level: 87, icon: "atom" },
    { name: "Flask & Node.js", desc: "REST APIs & backend services", level: 86, icon: "server" },
    { name: "Docker & Jenkins", desc: "CI/CD pipelines & AWS EC2", level: 88, icon: "wind" },
    { name: "MySQL & SQL", desc: "Relational data modeling", level: 86, icon: "git" },
    { name: "HTML5 & CSS3", desc: "Accessible, animated UI", level: 94, icon: "palette" },
    { name: "Git & GitHub", desc: "Version control & collaboration", level: 92, icon: "github" },
  ],

  // Projects with Category Filters (Real Repos from github.com/devbykushan)
  projectCategories: ["All", "Systems", "Networking", "DevOps", "Software"],
  projects: [
    {
      title: "RemoteOps System Monitor",
      category: "Systems",
      description: "Remote system monitoring & management tool in C using POSIX sockets, pthreads, binary file transfers, and real-time UDP telemetry.",
      tags: ["C", "POSIX Sockets", "Pthreads", "UDP"],
      gradient: "linear-gradient(135deg, #06b6d4, #0f766e)",
      liveUrl: "https://github.com/devbykushan/remoteops-system-monitor",
      repoUrl: "https://github.com/devbykushan/remoteops-system-monitor",
    },
    {
      title: "TechNova Enterprise Network",
      category: "Networking",
      description: "Enterprise network design and implementation in Cisco Packet Tracer featuring Multi-Area OSPF, VLANs, NAT/PAT, and Layer 2 Security.",
      tags: ["Cisco", "Multi-Area OSPF", "VLANs", "L2 Security"],
      gradient: "linear-gradient(135deg, #3b82f6, #6366f1)",
      liveUrl: "https://github.com/devbykushan/TechNova-Enterprise-Network",
      repoUrl: "https://github.com/devbykushan/TechNova-Enterprise-Network",
    },
    {
      title: "Two-Tier DevOps App",
      category: "DevOps",
      description: "Two-tier Flask + MySQL web application with Docker Compose, automated Jenkins CI/CD pipeline, and AWS EC2 deployment.",
      tags: ["Docker", "Jenkins", "AWS EC2", "Flask + MySQL"],
      gradient: "linear-gradient(135deg, #6366f1, #a855f7)",
      liveUrl: "https://github.com/devbykushan/two-tier-devops-app",
      repoUrl: "https://github.com/devbykushan/two-tier-devops-app",
    },
    {
      title: "Dewmina Super Line",
      category: "Software",
      description: "Real-time Bus Ticket Reservation & Fleet Management Platform (Live Showcase).",
      tags: ["Full Stack", "Real-Time", "Fleet Management"],
      gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
      liveUrl: "https://github.com/devbykushan/dewmina-superline",
      repoUrl: "https://github.com/devbykushan/dewmina-superline",
    },
    {
      title: "Universal Product Review Platform",
      category: "Software",
      description: "Modern TypeScript product review and discovery platform with clean component architecture.",
      tags: ["TypeScript", "Web App", "UI/UX"],
      gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
      liveUrl: "https://github.com/devbykushan/universal-product-review-platform",
      repoUrl: "https://github.com/devbykushan/universal-product-review-platform",
    },
    {
      title: "Real Estate Agent & Appointment System",
      category: "Software",
      description: "Java-based real estate agent discovery and client appointment scheduling system.",
      tags: ["Java", "OOP", "System Design"],
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      liveUrl: "https://github.com/devbykushan/RealEstateAgentFinderAndAppointmentSystem",
      repoUrl: "https://github.com/devbykushan/RealEstateAgentFinderAndAppointmentSystem",
    },
  ],

  // Experience & Focus Timeline
  experience: [
    {
      period: "2025 – Present",
      role: "Computer Systems, Networking & Full-Stack Dev",
      company: "Independent Engineering (@devbykushan)",
      summary: "Architecting full-stack web platforms, containerized Flask/MySQL cloud deployments on AWS EC2, and automated Jenkins CI/CD pipelines.",
      tags: ["TypeScript", "Docker", "AWS EC2", "Jenkins"],
    },
    {
      period: "2023 – 2025",
      role: "Systems Programming & Network Architecture",
      company: "Core Engineering Projects",
      summary: "Built multi-threaded C network monitors with POSIX sockets/UDP telemetry, Java enterprise systems, and Multi-Area OSPF topologies.",
      tags: ["C / POSIX", "Java", "Cisco OSPF", "VLANs"],
    },
  ],

  // Services (3x2 Grid)
  services: [
    { title: "System & Network Engineering", desc: "Enterprise network topologies, VLAN segmentation, OSPF routing, and L2 security." },
    { title: "Full-Stack Software Development", desc: "End-to-end web applications in TypeScript, React, Java, and Flask." },
    { title: "DevOps & Cloud Automation", desc: "Dockerized workloads, Jenkins CI/CD pipelines, and AWS EC2 deployments." },
    { title: "Low-Level & Socket Systems", desc: "Multi-threaded C tooling, POSIX networking, and real-time telemetry." },
    { title: "Database & API Architecture", desc: "Structured MySQL schemas, RESTful APIs, and scalable backend logic." },
    { title: "Modern UI/UX Engineering", desc: "Responsive, accessible interfaces with smooth hardware-accelerated motion." },
  ],

  // Testimonials / Endorsements
  testimonials: [
    {
      name: "Sarah Whitfield",
      title: "Founder, Horizon Labs",
      quote: "Strong engineering mindset from infrastructure up to the UI. Delivered our platform cleanly and ahead of schedule.",
      initials: "SW",
    },
    {
      name: "Daniel Reyes",
      title: "Product Lead, Verve AI",
      quote: "Rare combination of networking/systems depth and modern frontend craft. Deployment and performance were rock solid.",
      initials: "DR",
    },
    {
      name: "Amelia Ross",
      title: "Creative Director, Studio K",
      quote: "Clear communication, fast iteration, and a polished final product that elevated our entire online presence.",
      initials: "AR",
    },
  ],

  footerSkills: [
    "C / POSIX", "Cisco OSPF", "Java", "TypeScript", "React",
    "Flask", "MySQL", "Docker", "Jenkins", "AWS EC2",
  ],
};
