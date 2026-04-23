import {
  Droplets,
  Layout,
  Server,
  Zap,
  GraduationCap,
  Briefcase,
  Code2,
  CheckCircle2,
} from "lucide-react";
import profilePic from "../assets/ermi.jpg";
import project from "../assets/image1.jpg";
import myCV from "@/assets/MY_CV.pdf";

export const personalInfo = {
  name: "Ermiyas Daniel",
  title: "Junior Back-End Developer",
  // subtitle: "Engineering high-performance, scalable digital experiences.",
  role: "Junior Full-Stack Developer (MERN Stack)",
  // bio: "I am a Full Stack Engineer with a passion for building robust and scalable applications. With over 5 years of experience in the industry, I specialize in creating seamless user experiences and high-performance backends.",
  about: [
    "  Computer Science graduate  focused on the Node.js ecosystem. I build and test APIs using Express, MongoDB, and MySQL, ensuring everything works correctly through Postman.",
    "Technical Backend Developer dedicated to designing scalable systems, optimizing data schemas, and leveraging AI to bridge the gap between complex business logic and high-performance code.",
  ],
  email: "ermiyasdaniel619@gmail.com",
  socials: {
    // twitter: "https://twitter.com/alexrivera",
    linkedin: "https://linkedin.com/in/ermiyas-daniel-51a6053a8 ",
    github: "https://github.com/ermiyasdaniel619volkswagon",
  },
  resumeUrl: myCV,
  profileImage: profilePic,
};
export const skills = [
  {
    category: "Frontend Development",
    icon: Layout,
    color: "text-blue-500",
    items: [
      { name: "HTML", level: 70 },
      { name: "CSS", level: 55 },
      { name: "React ", level: 40 },
      { name: "Tailwind CSS", level: 40 },
    ],
  },
  {
    category: "Backend ",
    icon: Server,
    color: "text-emerald-500",
    items: [
      { name: "Node.js / Express", level: 60 },
      { name: "mongo DB", level: 45 },
      { name: "MySql", level: 40 },
    ],
  },
  {
    category: "Professional Tools",
    icon: Zap,
    color: "text-amber-500",
    items: [
      { name: "Git / GitHub", level: 55 },
      { name: "postman", level: 40 },
      { name: "Vs Code", level: 60 },
    ],
  },
];

export const projects = [
  {
    title: "VitalPulse: Blood Bank Management System",
    description:
      "MERN-stack system to track blood inventory with secure email/phone auth,role-based permissions,SMS integration. Focused on clean backend architecture & data security.",
    image: project,
    tags: ["React.js", "Node.js", "MongoDB", "Twilio SMS API"],
    icon: Droplets,
    iconColor: "text-red-600",
    link: "#",
    github:
      "https://github.com/ermiyasdaniel619volkswagon/Blood-Donation-Management-System.git",
  },
];

export const experiences = [
  {
    /* Step 1: The Awakening */
    title: "Software Development Fellow",
    company: "Ewnet Communication",
    period: "2024",
    description:
      "Marked my entry into professional development. Transitioned from basic HTML/JS to modern full-stack frameworks, gaining an entrepreneurial perspective on how software solves real-world problems.",
    icon: Briefcase,
    type: "work",
  },
  {
    /* Step 2: The Challenge (Final Project) */
    title: "Lead Full-Stack Developer",
    company: "unversity Final Project",
    period: "2025",
    description:
      "Following my experience with Ewnet Communication, I advanced into a second phase of development where I built a strong understanding of full-stack architecture. Applied modern frameworks to design and implement scalable solutions through university projects, focusing on backend development, API integration, and database systems.",
    icon: Code2,
    type: "work",
  },

  // description:
  {
    /* Step 3: Refinement & Testing */
    title: "Software Optimization Phase",
    company: "Independent Practice",
    period: "2025 - 2026",
    description:
      "Dedicated time to post-project refinement. Re-tested system components and addressed overlooked edge cases and technical constraints to elevate the software to a production-ready level.",
    icon: CheckCircle2,
    type: "work",
  },
  {
    /* Step 4: Graduation & Career Launch */
    title: "Computer Science Graduate",
    company: "Debre Berhan University",
    period: "2026 - Present",
    description:
      "Successfully graduated and now actively seeking opportunities. Prepared to leverage my journey—from foundational learning to complex system architecture—within a professional engineering team.",
    icon: GraduationCap,
    type: "education",
  },
];
