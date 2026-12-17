// ============================================================================
// EDITORIAL PORTFOLIO CONFIGURATION — Kushan Dewmina (@devbykushan)
// Computer System & Network Engineering | Software Development
// ============================================================================

export const PROFILE_DATA = {
  brandName: "Kushan",
  fullName: "Kushan Dewmina",
  handle: "@devbykushan",
  tagline: "Engineering systems that feel effortless.",
  subtitle:
    "Computer System & Network Engineering | Software Development — bridging resilient infrastructure, enterprise networks, and modern full-stack software.",
  avatarUrl: "./avatar.jpg",
  email: "nomithakushandewmina@gmail.com",
  githubUrl: "https://github.com/devbykushan",
  linkedinUrl: "https://www.linkedin.com/in/kushan-dewmina-086191364/",
  location: "Sri Lanka · Available Globally",

  about: {
    paragraphs: [
      "I'm Kushan Dewmina, focused on Computer System and Network Engineering alongside Full-Stack Software Development. I love taking complex technical problems and turning them into fast, reliable, human-centered systems.",
      "From multi-threaded C socket monitors and Multi-Area OSPF enterprise networks to containerized Flask/MySQL cloud deployments and TypeScript web apps, every layer is built with precision.",
    ],
    badgeRole: "Systems, Networks & Software",
    badgeQuote: "Ideas in motion.",
  },

  tools: [
    { name: "C & POSIX", sub: "Sockets & Pthreads", color: "#0ea5e9", glyph: "C" },
    { name: "Cisco", sub: "OSPF & VLANs", color: "#0284c7", glyph: "NET" },
    { name: "Java", sub: "Enterprise OOP", color: "#ea580c", glyph: "JV" },
    { name: "TypeScript", sub: "Type-Safe Web", color: "#2563eb", glyph: "TS" },
    { name: "React", sub: "Modern UI", color: "#06b6d4", glyph: "RE" },
    { name: "Docker", sub: "Containers & CI", color: "#1d4ed8", glyph: "DK" },
    { name: "AWS EC2", sub: "Cloud Hosting", color: "#d97706", glyph: "AWS" },
    { name: "GitHub", sub: "Open Source", color: "#18181b", glyph: "GIT" },
  ],

  orbitProjects: [
    {
      title: "RemoteOps Monitor",
      tag: "C · POSIX Sockets",
      summary: "Multi-threaded system monitor with binary transfers and real-time UDP telemetry.",
      accent: "#5c1919",
      url: "https://github.com/devbykushan/remoteops-system-monitor",
    },
    {
      title: "TechNova Network",
      tag: "Cisco · OSPF · VLANs",
      summary: "Enterprise network architecture with Multi-Area OSPF, NAT/PAT, and L2 Security.",
      accent: "#1e293b",
      url: "https://github.com/devbykushan/TechNova-Enterprise-Network",
    },
    {
      title: "Two-Tier DevOps",
      tag: "Docker · Jenkins · AWS",
      summary: "Automated Flask + MySQL CI/CD pipeline deployed cleanly on AWS EC2.",
      accent: "#3b1725",
      url: "https://github.com/devbykushan/two-tier-devops-app",
    },
    {
      title: "Dewmina Super Line",
      tag: "Full Stack · Real-Time",
      summary: "Real-time bus ticket reservation and fleet management web platform.",
      accent: "#18181b",
      url: "https://github.com/devbykushan/dewmina-superline",
    },
  ],

  workProjects: [
    {
      title: "Dewmina Super Line",
      category: "Full-Stack Platform",
      desc: "Real-time bus ticket reservation & fleet management platform built for live operations.",
      tags: ["Web App", "Real-Time", "Fleet"],
      gradient: "linear-gradient(135deg, #4a1414, #8b2635)",
      url: "https://github.com/devbykushan/dewmina-superline",
    },
    {
      title: "RemoteOps System Monitor",
      category: "Systems Engineering",
      desc: "Remote monitoring tool in C using POSIX sockets, pthreads, and real-time UDP telemetry.",
      tags: ["C", "POSIX", "Pthreads", "UDP"],
      gradient: "linear-gradient(135deg, #1e293b, #0f172a)",
      url: "https://github.com/devbykushan/remoteops-system-monitor",
    },
    {
      title: "TechNova Enterprise Network",
      category: "Network Architecture",
      desc: "Cisco Packet Tracer enterprise topology with Multi-Area OSPF, VLANs, NAT/PAT & L2 security.",
      tags: ["Cisco", "OSPF", "VLANs"],
      gradient: "linear-gradient(135deg, #312e81, #1e1b4b)",
      url: "https://github.com/devbykushan/TechNova-Enterprise-Network",
    },
    {
      title: "Two-Tier DevOps App",
      category: "DevOps & Cloud",
      desc: "Flask + MySQL app with Docker Compose, Jenkins CI/CD automation, and AWS EC2 deployment.",
      tags: ["Docker", "Jenkins", "AWS EC2"],
      gradient: "linear-gradient(135deg, #3b1725, #6b2137)",
      url: "https://github.com/devbykushan/two-tier-devops-app",
    },
    {
      title: "Universal Product Review",
      category: "Web Software",
      desc: "TypeScript product review and discovery platform with clean component architecture.",
      tags: ["TypeScript", "UI/UX"],
      gradient: "linear-gradient(135deg, #1f2937, #374151)",
      url: "https://github.com/devbykushan/universal-product-review-platform",
    },
    {
      title: "Real Estate Appointment System",
      category: "Java Application",
      desc: "Java-based real estate agent finder and client appointment scheduling system.",
      tags: ["Java", "OOP", "Scheduling"],
      gradient: "linear-gradient(135deg, #451a03, #78350f)",
      url: "https://github.com/devbykushan/RealEstateAgentFinderAndAppointmentSystem",
    },
  ],

  wallCards: [
    { title: "POSIX Sockets", sub: "Low-Level C", tone: "dark" },
    { title: "Multi-Area OSPF", sub: "Enterprise Routing", tone: "burgundy" },
    { title: "Docker & Jenkins", sub: "Automated CI/CD", tone: "dark" },
    { title: "TypeScript UI", sub: "Modern Web", tone: "cream" },
    { title: "AWS EC2 Cloud", sub: "Production Ops", tone: "burgundy" },
    { title: "Java Systems", sub: "Clean Architecture", tone: "dark" },
  ],

  services: [
    {
      title: "System & Network Engineering",
      desc: "Enterprise topologies, VLAN segmentation, Multi-Area OSPF routing, NAT/PAT, and Layer 2 security.",
      variant: "burgundy",
    },
    {
      title: "Full-Stack Software Dev",
      desc: "End-to-end web applications in TypeScript, React, Java, and Flask engineered for speed and clarity.",
      variant: "burgundy",
    },
    {
      title: "DevOps & Cloud Automation",
      desc: "Dockerized workloads, Jenkins CI/CD pipelines, and resilient AWS EC2 deployments.",
      variant: "cream",
    },
    {
      title: "Low-Level & Telemetry Tools",
      desc: "Multi-threaded C tooling, POSIX socket communication, and real-time UDP monitoring.",
      variant: "cream",
    },
  ],

  faqs: [
    {
      q: "What areas do you specialize in?",
      a: "I work across Computer System & Network Engineering (Cisco OSPF/VLANs, C/POSIX systems, Linux) and Full-Stack Software Development (TypeScript, React, Java, Flask, Docker, AWS).",
    },
    {
      q: "Are you available for freelance or collaborative projects?",
      a: "Yes — I'm open to software development, DevOps/cloud setup, network architecture, and interactive web portfolio or product builds.",
    },
    {
      q: "Where can I inspect your source code?",
      a: "All of my public repositories — including RemoteOps, TechNova Enterprise Network, Two-Tier DevOps App, and Dewmina Super Line — are available on github.com/devbykushan.",
    },
    {
      q: "How can we get in touch quickly?",
      a: "You can email me directly at nomithakushandewmina@gmail.com or connect with me on LinkedIn via the links below.",
    },
  ],
};
