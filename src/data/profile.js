import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

export const PROFILE = {
  name: "Aryan Kumar",
  role: "Full Stack Engineer",
  hometown: "Sasaram, India",
  currentCompany: {
    name: "ClassBoxes Technologies",
    url: "https://www.classboxes.com/",
  },
  education: "Computer Science · Chandigarh University · 2024",
  repo: "https://github.com/aryankumar-dev/aryankumar-portfolio",
  resume: {
    preview:
      "https://drive.google.com/file/d/1nWcunfnokmN4pWpzmYKIQq9-b8JoSyPm/preview",
    download:
      "https://drive.google.com/uc?export=download&id=1nWcunfnokmN4pWpzmYKIQq9-b8JoSyPm",
  },
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/aryankumar-dev", icon: FiGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aryankumar-dev",
    icon: FiLinkedin,
  },
  { label: "X", href: "https://x.com/aryankumar_dev", icon: FaXTwitter },
  {
    label: "Instagram",
    href: "https://www.instagram.com/socialaryan.ig",
    icon: FiInstagram,
  },
];

export const LINKEDIN = SOCIALS[1].href;
