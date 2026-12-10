// Edit this file to update your name, links, projects and skills.
export const site = {
  name: "CanDid",
  title: "Web Developer",
  // Replace with your real domain when you have one (no trailing slash).
  url: "https://your-domain.com",
  description:
    "Hire CanDid, a JavaScript and MERN-stack web developer in Nigeria, for fast, animated websites and full-stack apps built with React, Next.js and Node.js.",
  keywords: [
    "web developer",
    "frontend developer",
    "MERN-stack developer",
    "Next.js developer",
    "React developer",
    "web developer in Nigeria",
    "portfolio",
  ],
  email: "olacandid@gmail.com",
  links: {
    github: "https://github.com/DeCanDid",
    linkedin: "https://www.linkedin.com/in/ismail-abdulbaseet",
    whatsapp: "https://wa.me/2349033179950",
    x: "", // Add your X link here and it will appear automatically.
  },
  about:
    "I'm CanDid, a web developer who builds fast, good-looking websites and full-stack apps for businesses and organisations. I care most about the frontend: layout, motion and performance. I also build the backend with Node, Express, Sepabase, and MongoDB, so a project can go from idea to live site with one person.",
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  url?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "Obravision",
    description:
      "A laptop store in Victoria Island, Lagos. Shoppers search by brand, condition and budget, buy one unit or in bulk, and confirm orders on WhatsApp.",
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    url: "https://obravision.com",
  },
  {
    title: "Living Sustainably Here",
    description:
      "The website for a multi-volume anthology on African perspectives on the SDGs, with volumes, contributors, expert reviews, events and stockists.",
    stack: ["Next.js", "TypeScript"],
    url: "https://livingsustainablyhereanthology.com",
  },
  {
  title: "Cosmic Defender",
  description:
    "A browser space shooter where you defend the galaxy from alien invaders. Dodge, shoot, and chase a high score, with keyboard and touch controls.",
  stack: ["JavaScript", "HTML and CSS"],
  url: "https://cosmic-defender-firee.netlify.app",
},
  {
    title: "School management system",
    description:
      "A platform for running a school day to day. Currently in development.",
    stack: ["In progress"],
    status: "In progress",
  },
];

export const skillGroups = [
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Bootstrap 5", "HTML and CSS"] },
  { name: "Backend", items: ["Node.js", "Express", "MongoDB", "Supabase", "REST APIs"] },
  { name: "Motion and 3D", items: ["GSAP", "Three.js", "React Three Fiber"] },
];
