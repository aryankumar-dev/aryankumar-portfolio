import blog from "../Assets/Blog/blog.png";
import tele from "../Assets/Blog/tele.webp";
import genai from "../Assets/Blog/genai.png";
import genai1 from "../Assets/Blog/genai1.png";
import agenticai from "../Assets/Blog/agenticai.png";

export const BLOGS = [
  {
    imgPath: genai1,
    title: "Introduction to Generative AI (For Absolute Beginners)",
    platform: "LinkedIn",
    description:
      "A beginner-friendly guide to Generative AI: how AI generates text, images, and code, and how GPT works internally using tokenization, embeddings, positional encoding, and self-attention. Simple explanations with code examples.",
    link: "https://www.linkedin.com/pulse/introduction-generative-ai-absolute-beginners-aryan-kumar-tco5c/?trackingId=%2F%2F67UcBaQUOkEpNm0HLBlA%3D%3D",
  },
  {
    imgPath: agenticai,
    title: "Agentic AI: Build Your Own Cursor",
    platform: "LinkedIn",
    description:
      "How Large Language Models go beyond text generation to perform real-time tasks, and how to build your own intelligent cursor that fetches live data, automates coding, and executes commands.",
    link: "https://www.linkedin.com/pulse/agentic-ai-build-your-own-cursor-aryan-kumar-fym7c/?trackingId=%2F%2F67UcBaQUOkEpNm0HLBlA%3D%3D",
  },
  {
    imgPath: genai,
    title: "Mastering Prompting in Generative AI: Garbage In, Garbage Out",
    platform: "LinkedIn",
    description:
      "Why Garbage In, Garbage Out matters, popular prompt formats like Alpaca, ChatML, and Instruct, and key techniques: zero-shot, few-shot, chain-of-thought, self-consistency, and persona-based prompting.",
    link: "https://www.linkedin.com/pulse/mastering-prompting-generative-ai-garbage-out-aryan-kumar-ujffc/?trackingId=ZnRqJYHyRJmZ3xbckBeCHQ%3D%3D",
  },
  {
    imgPath: blog,
    title: "Prototype and Polyfills",
    platform: "Hashnode",
    description:
      "How JavaScript's prototype mechanism lets objects inherit properties and methods from other objects, and why everything in JavaScript is ultimately defined by the object prototype.",
    link: "https://objectandmemoryinjs.hashnode.dev/prototype-and-polyfills",
  },
  {
    imgPath: tele,
    title: "Teleportation through JavaScript",
    platform: "Hashnode",
    description:
      "A look at how JavaScript manages memory: small, fast stack memory for primitives in LIFO order, and larger heap memory where data is stored by reference.",
    link: "https://teleportationofhuman.hashnode.dev",
  },
];
