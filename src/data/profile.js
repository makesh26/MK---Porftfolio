export const profile = {
  name: "Makesh Kumar D",
  initials: "MK",
  role: "Full Stack Developer",
  education: "BSc Computer Science",
  university: "Bharathiar University",
  location: "Tamil Nadu, India",
  status: "Fresher · Open to opportunities",
  email: "makeshkumar2626@gmail.com",
  whatsapp: "+91 9487318185",
  whatsappLink: "https://wa.me/919487318185",
  linkedin: "https://www.linkedin.com/in/makeshkumar-d-/",
  github: "https://github.com/makesh26",
  tagline: "I ship working software, not just demos.",
  summary:
    "Full Stack Developer who builds production systems end to end — from a live agri-machinery business site to internal tools that automate real operational work. Comfortable across the stack, and currently deep in a CRM build.",
  longBio: [
    "I'm Makesh, a Full Stack Developer and BSc Computer Science graduate from Bharathiar University. I like building software that actually goes live and gets used — not just polished demos.",
    "My first big project, The Agri World, is a live business site for an agricultural machinery company in Erode, handling real customer and admin workflows. My second, an Automated Staff Shift Planner, replaced a manual scheduling process with something predictable and fast.",
    "Right now I'm building a CRM from scratch — handling auth, data modeling, and dashboards for a real business use case. I learn fastest by shipping, and I'm always looking for the next hard problem to build my way through.",
  ],
  stats: [
    { value: "2+", label: "Projects Shipped" },
    { value: "1", label: "CRM In Progress" },
    { value: "100%", label: "Hands-On Build" },
  ],
  tags: ["BSc CS Graduate", "Based in Tamil Nadu", "Open to Opportunities"],
};

export const buildLog = [
  {
    status: "shipped",
    title: "The Agri World",
    date: "Live",
  },
  {
    status: "shipped",
    title: "Shift Planner",
    date: "Live",
  },
  {
    status: "in-progress",
    title: "CRM Build",
    date: "In Progress",
  },
  {
    status: "queued",
    title: "Next Build",
    date: "Queued",
  },
];

export const projects = [
  {
    id: "agri-world",
    name: "The Agri World",
    accent: "copper",
    category: "Live Business Platform",
    description:
      "A live website for an agricultural machinery company in Erode, Tamil Nadu — covering admin and employee logins, a product catalogue for equipment like power weeders and water pumps, and a customer feedback flow.",
    stack: ["HTML", "CSS", "JavaScript", "Admin Auth"],
    github: null,
    demo: "https://theagriworld.net/",
    featured: true,
    status: "Live in Production",
  },
  {
    id: "shift-planner",
    name: "Automated Staff Shift Planner",
    accent: "slatery",
    category: "Internal Tool",
    description:
      "A scheduling system that automates staff shift planning — replacing manual roster work with a faster, more predictable workflow for assigning and tracking shifts.",
    stack: ["Maven", "Java", "MySQL"],
    github: null,
    demo: null,
    featured: true,
    status: "Completed",
  },
  {
    id: "crm",
    name: "TAW CRM",
    accent: "copper",
    category: "Currently Building",
    description:
      "A CRM built for a real business, currently in active development — covering customer records, pipeline tracking, and the operational dashboard underneath it.",
    stack: ["Maven", "Java", "MySQL"],
    github: "https://github.com/tawdigital26/tawcrm",
    demo: null,
    featured: true,
    status: "In Progress",
    inProgress: true,
  },
];

export const skills = [
  { name: "HTML", category: "core", icon: "FileCode" },
  { name: "CSS", category: "core", icon: "Palette" },
  { name: "JavaScript", category: "core", icon: "Braces" },
  { name: "Java", category: "core", icon: "Coffee" },
  { name: "MySQL", category: "core", icon: "Database" },
  { name: "Maven", category: "core", icon: "Box" },
  { name: "React", category: "framework", icon: "Code2" },
  { name: "Node.js", category: "framework", icon: "Server" },
  { name: "Git", category: "tool", icon: "GitBranch" },
];

export const socials = [
  { name: "GitHub", href: profile.github, icon: "github" },
  { name: "LinkedIn", href: profile.linkedin, icon: "linkedin" },
  { name: "WhatsApp", href: profile.whatsappLink, icon: "whatsapp" },
  { name: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];
