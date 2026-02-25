export const DATA = {
  name: "Saiyad Mohammad",
  titleTop: "Software Engineer.",
  subtitle:
    "Backend-focused Full Stack Developer. I build backend-driven apps with clean architecture and reliable APIs. Laravel & Node are my comfort zone.",
  location: "Dhaka, Bangladesh",
  email: "syedmohammod52@gmail.com",
  github: "https://github.com/saiyadm99",
  linkedin: "https://www.linkedin.com/in/saiyadm99/",
  oldPortfolio: "https://saiyadm99.github.io/portfolio/",

  stats: [
    { value: "700+", label: "Problems Solved" },
    { value: "3×", label: "ICPC Regionals" },
    { value: "Laravel / Node", label: "Backend Focus" },
  ],

  about: [
    "I build backend-heavy web applications with Laravel and Node.js, focusing on clean architecture, database design, and reliable APIs.",
    "I enjoy building real systems — admin workflows, authentication, file handling, and scalable content/product platforms.",
  ],

  experience: {
    role: "Laravel Developer (Backend-focused)",
    company: "Triad Solution",
    time: "Aug 2025 — Present",
    stack: "Laravel • MySQL • Blade",
    bullets: [
      "Built backend modules and admin workflows with structured validation and clean MVC patterns.",
      "Developed REST APIs and integrated backend services with frontend requirements.",
      "Implemented SEO-friendly slugs and safe media lifecycle on update/delete.",
      "Improved content workflows using filtering and pagination for large lists.",
    ],
  },

  projects: [
    {
      id: "lms",
      title: "Learning Management System (LMS)",
      subtitle: "Role-based admin + student portal with protected routes.",
      image: "/projects/lms.png",
      tags: ["Next.js", "Redux Toolkit", "Tailwind", "Axios"],
      live: "https://lms-frontend-one-silk.vercel.app",
      code: "https://github.com/saiyadm99/lms-frontend",
      bullets: [
        "Role-based routing with middleware protection.",
        "JWT cookie auth flow with backend verification.",
        "Course catalog + filtering with async store updates.",
      ],
    },
    {
      id: "biochem",
      title: "Bio-Chemical Product & Content Platform",
      subtitle: "Backend-driven admin system for products & content.",
      image: "/projects/biochem.png",
      tags: ["Laravel", "MySQL", "Blade", "JavaScript"],
      live: "https://biochem.triadsolution.com",
      code: "https://github.com/saiyadm99/biochem",
      bullets: [
        "Admin workflows for products, certifications, blogs, and pages.",
        "Filtering + pagination with reusable templates.",
        "File handling flows with consistent rendering.",
      ],
    },
  ],

  skills: [
    { group: "Backend", items: ["Laravel", "Node.js", "Express", "REST APIs", "JWT Auth"] },
    { group: "Frontend", items: ["Next.js", "React", "Redux Toolkit", "Tailwind CSS"] },
    { group: "Database", items: ["MySQL", "PostgreSQL", "MongoDB"] },
    { group: "Tools", items: ["Git/GitHub", "Postman", "Linux Basics"] },
  ],

  cp: {
    bullets: [
      "Solved 700+ problems across platforms with strong DSA foundation.",
      "Participated in ICPC Regional Contests three consecutive years (2022–2024).",
      "Comfortable writing optimized solutions with clean complexity thinking.",
    ],
    codeforces: "https://codeforces.com/profile/saiyadm99",
    leetcode: "https://leetcode.com/saiyadm99/",
    icpcProfile: "https://icpc.global/ICPCID/ENXE2S0DK1N8",
  },
};