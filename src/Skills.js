import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

import {
  Cpu,
  Radio,
  Network,
  Cable,
  FileCode2,
  Code2,
} from "lucide-react";

// Each skill carries its icon component (rendered directly, not as an HTML string)
// and a brand color used to tint the icon on hover.
export const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E44D26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" }, // ✅ Fixed
      { name: "JavaScript", icon: SiJavascript, color: "#F0DB4F" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#F5F5F5" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F0DB4F" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "SQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    category: "Data & Automation",
    skills: [
      { name: "Python Automation", icon: SiPython, color: "#FFD43B" },
      { name: "CANoe", icon: Cpu, color: "#FF7A45" },
      { name: "CAPL", icon: FileCode2, color: "#FF7A45" },
      { name: "CAN Communication", icon: Network, color: "#FF7A45" },
      { name: "LIN", icon: Radio, color: "#FF7A45" },
      { name: "Ethernet", icon: Cable, color: "#FF7A45" },
    ],
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F5F5F5" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: Code2, color: "#007ACC" },
    ],
  },
];