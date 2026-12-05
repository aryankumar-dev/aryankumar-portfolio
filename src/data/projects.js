import prepyatra from "../Assets/Projects/prepyatra.png";
import moodify from "../Assets/Projects/moodify.png";
import weather from "../Assets/Projects/weather.png";
import jobboard from "../Assets/Projects/jobboard.png";
import eductionalwebsite from "../Assets/Projects/eductionalwebsite.png";
import fitforge from "../Assets/Projects/fitforge.png";
import opentalent from "../Assets/Projects/opentalent.png";
import scansmatter from "../Assets/Projects/scansmatter.png";

// The first three are shown as "Selected work" on the home page.
export const PROJECTS = [
  {
    imgPath: prepyatra,
    title: "PrepYatra",
    description:
      "AI-integrated job preparation platform for jobseekers. Features an AI chatbot for interview prep, recruiter details, interview schedules, study tracking with prep logs, and top tech questions, with AI giving instant guidance and answering job-related queries.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Generative AI"],
    ghLink: "https://github.com/aryankumar-dev/prepyatra",
    demoLink: "https://prepyatra.vercel.app",
  },
  {
    imgPath: fitforge,
    title: "FitForge AI",
    description:
      "An AI-powered fitness companion that helps users create personalized workout plans, track progress, and stay motivated with smart recommendations and an intuitive experience.",
    stack: ["Generative AI"],
    ghLink: "https://github.com/aryankumar-dev/FitForge-AI",
    demoLink: "https://fit-forge-ai-ivory.vercel.app/",
  },
  {
    imgPath: scansmatter,
    title: "ScansMatter",
    description:
      "A web platform built with PHP and Laravel, providing a structured, database-driven experience for its users.",
    stack: ["PHP", "Laravel"],
    demoLink: "https://scansmatter.com/home",
  },
  {
    imgPath: opentalent,
    title: "OpenTalent",
    description:
      "A talent discovery and hiring platform that connects recruiters with skilled professionals, streamlining the process of finding and evaluating top talent.",
    demoLink: "https://www.opentalent.in/",
  },
  {
    imgPath: moodify,
    title: "Moodify",
    description:
      "A full-stack web app that recommends curated Spotify playlists based on your current mood, like happy, sad, or excited. It uses the Spotify23 API (via RapidAPI) to fetch mood-relevant music and lets users save favorites.",
    stack: ["MongoDB", "Spotify API"],
    ghLink: "https://github.com/aryankumar-dev/Moodify",
    demoLink: "https://moodify-ochre-two.vercel.app",
  },
  {
    imgPath: jobboard,
    title: "Kanban Board",
    description:
      "A Kanban board with secure JWT authentication for login and signup, email notifications for user activity, and smooth drag-and-drop task management across boards with a responsive design.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    ghLink: "https://github.com/aryankumar-dev/kanban-board",
    demoLink: "https://kanban-board-eight-mu.vercel.app/",
  },
  {
    imgPath: jobboard,
    title: "Job Board",
    description:
      "A professional job listing platform where users can browse, filter, and view job details, with pagination, multi-criteria filtering, a modal-based application flow, tabbed views, and local storage.",
    ghLink: "https://github.com/aryankumar-dev/Job-Board",
    demoLink: "https://job-board-lovat-two.vercel.app/",
  },
  {
    imgPath: weather,
    title: "Weather Now",
    description:
      "A weather app using the OpenWeather API that fetches live weather data from user input and shows it in a clean UI. Every search is stored to track search history and weather trends.",
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenWeather API"],
    ghLink: "https://github.com/aryankumar-dev/Weather-Now",
    demoLink: "https://weather-now-navy.vercel.app",
  },
  {
    imgPath: eductionalwebsite,
    title: "Educational Website",
    description:
      "Helps students access study materials, video tutorials, and practice resources in one place to excel in their exams.",
    stack: ["HTML", "CSS", "JavaScript", "MySQL"],
    ghLink:
      "https://github.com/aryankumar-dev/educational-website?tab=readme-ov-file",
  },
];
