import {
  DiJavascript1,
  DiHtml5,
  DiCss3,
  DiPython,
  DiJava,
  DiGit,
  DiPhp,
} from "react-icons/di";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiJsonwebtokens,
  SiOpenai,
  SiGithub,
  SiDocker,
  SiLaravel,
  SiVisualstudiocode,
  SiPostman,
  SiAmazonaws,
  SiMacos,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { BsStars, BsRobot } from "react-icons/bs";

export const SKILL_GROUPS = [
  {
    title: "Languages",
    tagline: "The foundations I write every day",
    skills: [
      { icon: DiJavascript1, label: "JavaScript" },
      { icon: DiPython, label: "Python" },
      { icon: DiJava, label: "Java" },
      { icon: DiHtml5, label: "HTML" },
      { icon: DiCss3, label: "CSS" },
    ],
  },
  {
    title: "Full stack",
    tagline: "How I build products end to end",
    skills: [
      { icon: SiReact, label: "React.js" },
      { icon: SiNextdotjs, label: "Next.js" },
      { icon: SiNodedotjs, label: "Node.js" },
      { icon: SiExpress, label: "Express.js" },
      { icon: SiMongodb, label: "MongoDB" },
      { icon: SiMysql, label: "MySQL" },
      { icon: DiPhp, label: "PHP" },
      { icon: SiLaravel, label: "Laravel" },
      { icon: TbApi, label: "REST APIs" },
      { icon: SiJsonwebtokens, label: "JWT Auth" },
    ],
  },
  {
    title: "AI & tooling",
    tagline: "What I use to ship faster and smarter",
    skills: [
      { icon: BsStars, label: "Generative AI" },
      { icon: SiOpenai, label: "OpenAI API" },
      { icon: BsRobot, label: "Claude API" },
      { icon: BsRobot, label: "Gemini API" },
      { icon: DiGit, label: "Git" },
      { icon: SiGithub, label: "GitHub" },
      { icon: SiDocker, label: "Docker" },
    ],
  },
];

export const TOOLS = [
  { icon: SiMacos, label: "macOS" },
  { icon: SiVisualstudiocode, label: "VS Code" },
  { icon: SiPostman, label: "Postman" },
  { icon: SiDocker, label: "Docker" },
  { icon: SiAmazonaws, label: "AWS" },
  { icon: SiOpenai, label: "OpenAI" },
  { icon: BsRobot, label: "Gemini" },
  { icon: BsStars, label: "Claude" },
];
