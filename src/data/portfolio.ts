import { Project, Skill, Experience, Contact, SkillCategory } from '@/types';

export const skillCategories: { id: SkillCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'creative', label: 'Creative' },
];

export const portfolioData = {
  personal: {
    name: "Gokulprasath",
    monogram: "GP",
    title: "Full-Stack Developer & Creative Technologist",
    shortRole: "Full-Stack Developer",
    availability: "Open to full-stack roles & freelance",
    bio: "I build modern, responsive web applications with Next.js, React, and AI—combining engineering precision with a video editor's eye for visual storytelling.",
    avatar: "/620123205015.jpeg",
    resumeUrl: "/resume.pdf",
    hasResume: false, // Set to true once public/resume.pdf is added
    siteUrl: "https://gokulprasath-portfolio.com",
  },

  projects: [
    {
      id: "tg-fun-hub",
      title: "TG Fun Hub",
      category: "Social · Full-Stack · AI",
      description:
        "A mobile-first social media platform delivering an Instagram-style experience with real-time feeds, swipeable reels, music streaming, integrated e-commerce, and a Gemini AI concierge bot.",
      previewVariant: "funhub",
      featured: true,
      tags: ["Next.js", "React", "MongoDB", "Tailwind CSS", "Cloudinary", "Gemini AI"],
      highlights: [
        "Real-time social feed paired with swipeable short-form reels",
        "Integrated music streaming and e-commerce storefront flows",
        "Intelligent Gemini AI concierge bot built into the app experience",
        "Cloud media management and delivery powered by Cloudinary",
      ],
      architectureNote:
        "Full-stack Next.js application backed by MongoDB for content, users, and commerce data, with Cloudinary handling media assets and Gemini AI powering conversational assistance.",
      liveUrl: "https://tgfunhub.vercel.app/",
      githubUrl: "https://github.com/gokulprasath-k20/tgfunhub",
    },
    {
      id: "avs-nexus",
      title: "AVS Nexus",
      category: "EdTech · Real-Time Platform",
      description:
        "A modular student skill evaluation platform with a real-time coding environment, multi-role access (student, admin, super admin), dynamic modules, partial scoring, and admin filtering and activity tracking.",
      previewVariant: "nexus",
      tags: ["Next.js", "MongoDB", "Node.js", "Real-time"],
      highlights: [
        "Real-time coding environment for hands-on skill assessments",
        "Multi-role access control for students, admins, and super admins",
        "Dynamic evaluation modules with partial scoring support",
        "Admin dashboard with filtering and student activity tracking",
      ],
      architectureNote:
        "Role-gated full-stack architecture using Next.js, Node.js, and MongoDB to coordinate modular assessments and real-time submission tracking.",
      liveUrl: "https://avsnexus.vercel.app",
      githubUrl: "https://github.com/gokulprasath-k20/avsnexus",
    },
    {
      id: "skilltojob-ai",
      title: "SkillToJob AI",
      category: "AI · Career Platform",
      description:
        "An AI-powered career development platform designed to bridge the gap between a candidate's existing skills and relevant job opportunities.",
      previewVariant: "skilltojob",
      tags: ["Next.js", "AI", "OpenAI"],
      highlights: [
        "AI-assisted mapping between developer skills and target roles",
        "Structured career and skill recommendation workflows",
        "Built end-to-end with Next.js App Router",
      ],
      architectureNote:
        "Next.js web platform integrating OpenAI APIs for career analysis and skill matching.",
      liveUrl: "https://skilltojob-ai.vercel.app/",
      githubUrl: "https://github.com/gokulprasath-k20/skilltojob-ai",
    },
    {
      id: "tgstreams",
      title: "TGStreams",
      category: "WebRTC · Real-Time Media",
      description:
        "A real-time communication and streaming platform built for seamless live interaction and content sharing.",
      previewVariant: "tgstreams",
      tags: ["React", "Node.js", "WebRTC"],
      highlights: [
        "Peer-to-peer real-time media streaming powered by WebRTC",
        "Live interaction and content sharing workflows",
        "React frontend backed by a Node.js server",
      ],
      architectureNote:
        "React frontend communicating over WebRTC media channels with a Node.js coordination backend.",
      liveUrl: "https://tgstreams.vercel.app/",
      githubUrl: "https://github.com/gokulprasath-k20/tgstreams",
    },
    {
      id: "zentrix-technology",
      title: "Zentrix Technology",
      category: "Web Platform · Digital Agency",
      description:
        "A professional technology solutions platform showcasing modern web services and digital transformation offerings with crisp motion design.",
      previewVariant: "zentrix",
      tags: ["Next.js", "Tailwind CSS", "React"],
      highlights: [
        "Modern responsive showcase for digital services and solutions",
        "Clean visual hierarchy and responsive motion design",
        "Modular component architecture with Next.js and Tailwind CSS",
      ],
      architectureNote:
        "Static-friendly Next.js and React frontend styled with Tailwind CSS.",
      liveUrl: "https://zentrix-technology.vercel.app/",
      githubUrl: "https://github.com/gokulprasath-k20/zentrix-technology",
    },
  ] as Project[],

  skills: [
    // Frontend
    { name: "React", category: "frontend" },
    { name: "Next.js", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "Tailwind CSS", category: "frontend" },

    // Backend
    { name: "Node.js", category: "backend" },
    { name: "MongoDB", category: "backend" },
    { name: "SQL", category: "backend" },
    { name: "WebRTC", category: "backend" },
    { name: "Cloudinary", category: "backend" },

    // AI & ML
    { name: "Python", category: "ai" },
    { name: "TensorFlow", category: "ai" },
    { name: "scikit-learn", category: "ai" },
    { name: "Pandas", category: "ai" },
    { name: "OpenAI API", category: "ai" },
    { name: "Gemini AI", category: "ai" },

    // Creative
    { name: "Adobe Premiere Pro", category: "creative" },
    { name: "After Effects", category: "creative" },
    { name: "Photoshop", category: "creative" },
    { name: "Illustrator", category: "creative" },
    { name: "Figma", category: "creative" },
  ] as Skill[],

  experience: [
    {
      company: "Trident Creative Lab",
      position: "Video Editor",
      period: "2026 - Present",
      description: [
        "Crafting high-quality visual content and professional video edits",
        "Collaborating with creative teams to deliver engaging multimedia experiences",
        "Utilizing advanced editing techniques to enhance storytelling and brand identity",
      ],
      technologies: ["Adobe Premiere Pro", "After Effects", "Photoshop", "Illustrator"],
    },
    {
      company: "Valli Super Speciality Hospital",
      position: "Application Developer & HMS Administrator",
      period: "2025 (6 months, part-time)",
      description: [
        "Developed and maintained hospital application systems for patient management",
        "Implemented HMS (Hospital Management System) features to streamline clinical workflows",
        "Collaborated with medical staff to understand requirements and deliver functional solutions",
      ],
      technologies: ["Python", "React", "MongoDB", "Node.js", "SQL"],
    },
  ] as Experience[],

  contact: {
    email: "gokulprasath.k20@gmail.com",
    phone: "+91 6380957425",
    linkedin: "https://www.linkedin.com/in/gokul-prasath-6048382a1/",
    github: "https://github.com/gokulprasath-k20",
    twitter: "https://twitter.com/gokulprasath",
    location: "Salem, Tamil Nadu, India",
  } as Contact,
};
