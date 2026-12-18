import FocusMode from "./imgs/focusModeExtension.webp";
import BillSplitter from "./imgs/Bill-splitter.webp";
import BookList from "./imgs/bookList.webp";
import XClone from "./imgs/XClone.webp";
import UrlShortener from "./imgs/UrlShortener.webp";
import Rhythm from "./imgs/rhythm.webp";
import theNorthFace from "./imgs/theNorthFace.webp";
import graphite from "./imgs/graphite.webp";
import findit from "./imgs/findit.webp";
import aiChatBot from "./imgs/aiChatBot.webp";
import gmeet from "./imgs/gmeet.webp";
import HabitStreaks from "./imgs/HabitStreaks.webp";

import FocusModeFull from "./imgs/full/focusModeExtension.webp";
import BillSplitterFull from "./imgs/full/Bill-splitter.webp";
import BookListFull from "./imgs/full/bookList.webp";
import XCloneFull from "./imgs/full/XClone.webp";
import UrlShortenerFull from "./imgs/full/UrlShortener.webp";
import RhythmFull from "./imgs/full/rhythm.webp";
import theNorthFaceFull from "./imgs/full/theNorthFace.webp";
import graphiteFull from "./imgs/full/graphite.webp";
import finditFull from "./imgs/full/findit.webp";
import aiChatBotFull from "./imgs/full/aiChatBot.webp";
import gmeetFull from "./imgs/full/gmeet.webp";
import HabitStreaksFull from "./imgs/full/HabitStreaks.webp";

export type Category = "Full-Stack" | "Frontend" | "Extensions";

export interface Project {
  image: string;
  width: number;
  height: number;
  fullImage: string;
  fullWidth: number;
  fullHeight: number;
  heading: string;
  description: string;
  techStack: string[];
  github: string;
  liveLink: string;
  category: Category;
  year: string;
}

export const ProjectData: Project[] = [
  {
    image: HabitStreaks,
    width: 1200,
    height: 730,
    fullImage: HabitStreaksFull,
    fullWidth: 3420,
    fullHeight: 2080,
    heading: "HabitStreaks",
    description:
      "HabitStreaks is a full-stack habit tracker featuring a GitHub-style annual graph, weekly streak goals, and a responsive, mobile-first interface. Each habit you add receives a dynamic 12-month heatmap.",
    techStack: ["Reactjs", "TypeScript", "Expressjs", "Postgresql"],
    github: "https://github.com/ankitsensei/HabitStreaks",
    liveLink: "https://habit-streaks-k22x.vercel.app/",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: gmeet,
    width: 1200,
    height: 707,
    fullImage: gmeetFull,
    fullWidth: 3420,
    fullHeight: 2016,
    heading: "gmeet",
    description:
      "Video meetings made simple. A Google Meet-style video conferencing app built with Next.js, ZegoCloud, and MongoDB.",
    techStack: ["Nextjs", "TypeScript", "MongoDB"],
    github: "https://github.com/ankitsensei/gmeet",
    liveLink: "https://gmeet-three.vercel.app",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: aiChatBot,
    width: 1200,
    height: 706,
    fullImage: aiChatBotFull,
    fullWidth: 3420,
    fullHeight: 2012,
    heading: "mini-chatbot",
    description:
      "A lightweight AI chat interface built with Next.js (App Router) and the Gemini API. Ask anything — powered by gemini-3.6-flash with a clean, responsive UI.",
    techStack: ["Nextjs", "TypeScript"],
    github: "https://github.com/ankitsensei/mini-chatbot",
    liveLink: "https://chat-bot-tau-taupe.vercel.app",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: findit,
    width: 1200,
    height: 730,
    fullImage: finditFull,
    fullWidth: 3420,
    fullHeight: 2080,
    heading: "findIt",
    description:
      "A community-powered lost & found platform. Report what you lost or what you found, pin it on a map, and reconnect with the rightful owner.",
    techStack: ["ReactJs", "Typescript", "Node", "Express", "postgresql"],
    github: "https://github.com/ankitsensei/findIt",
    liveLink: "https://find-it-rho.vercel.app",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: graphite,
    width: 1200,
    height: 708,
    fullImage: graphiteFull,
    fullWidth: 2394,
    fullHeight: 1412,
    heading: "graphite",
    description:
      "Graphite is an open-source, lightweight note-taking application designed for developers and technical writers.",
    techStack: ["ReactJs", "Typescript", "Tiptap", "Shiki"],
    github: "https://github.com/ankitsensei/graphite",
    liveLink: "https://graphite-five-plum.vercel.app",
    category: "Frontend",
    year: "2026",
  },
  {
    image: theNorthFace,
    width: 1200,
    height: 708,
    fullImage: theNorthFaceFull,
    fullWidth: 2394,
    fullHeight: 1412,
    heading: "theNorthFace",
    description:
      "A full-stack MERN e-commerce application with secure authentication, product management, shopping cart, Stripe payments, Cash on Delivery, order tracking, an admin dashboard.",
    techStack: ["ReactJs", "Nodejs", "Express", "MongoDB"],
    github: "https://github.com/ankitsensei/theNorthFace",
    liveLink: "https://the-north-face-kappa.vercel.app",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: UrlShortener,
    width: 1200,
    height: 709,
    fullImage: UrlShortenerFull,
    fullWidth: 2394,
    fullHeight: 1414,
    heading: "url-shortener",
    description:
      "A URL shortener converts long web links into shorter, easy-to-share URLs while redirecting users to the original page.",
    techStack: ["Nodejs", "Expressjs", "MongoDB", "ReactJs"],
    github: "https://github.com/ankitsensei/url-shortener",
    liveLink: "",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: XClone,
    width: 1200,
    height: 708,
    fullImage: XCloneFull,
    fullWidth: 2394,
    fullHeight: 1412,
    heading: "X-Clone",
    description:
      "A full-stack CRUD web app for X-posts collection. Users can add, edit, delete, and view X-posts with details like texts and images in one place.",
    techStack: ["Nodejs", "Expressjs", "MongoDB", "ReactJs"],
    github: "https://github.com/ankitsensei/X-Clone",
    liveLink: "https://x-clone-phi-one.vercel.app",
    category: "Full-Stack",
    year: "2026",
  },
  {
    image: BookList,
    width: 1200,
    height: 780,
    fullImage: BookListFull,
    fullWidth: 2394,
    fullHeight: 1556,
    heading: "Book List",
    description:
      "A full-stack CRUD web app for managing a personal book collection. Users can add, edit, delete, and view books with details like title, author, publish year, and cover images in one place.",
    techStack: ["NodeJs", "ExpressJs", "MongoDB", "ReactJs"],
    github: "https://github.com/ankitsensei/book-store",
    liveLink: "https://book-store-one-lac.vercel.app",
    category: "Full-Stack",
    year: "2025",
  },
  {
    image: Rhythm,
    width: 1200,
    height: 706,
    fullImage: RhythmFull,
    fullWidth: 2394,
    fullHeight: 1409,
    heading: "rhythm",
    description:
      "A modern music player built with React, TypeScript, Tailwind CSS, and the YouTube Data API. Search songs, play music instantly, control playback with keyboard shortcuts, and enjoy a clean Spotify-inspired experience.",
    techStack: ["ReactJs", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/ankitsensei/rhythm",
    liveLink: "https://rhythm-topaz.vercel.app",
    category: "Frontend",
    year: "2025",
  },
  {
    image: FocusMode,
    width: 1200,
    height: 675,
    fullImage: FocusModeFull,
    fullWidth: 1920,
    fullHeight: 1080,
    heading: "Focus Mode",
    description:
      "A Chrome extension that helps improve productivity by blocking distracting websites. Users can add sites to a custom block list and stay focused on tasks without interruptions during work sessions.",
    techStack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitsensei/Focus-Mode-Extension",
    liveLink: "https://github.com/ankitsensei/Focus-Mode-Extension",
    category: "Extensions",
    year: "2024",
  },
  {
    image: BillSplitter,
    width: 1200,
    height: 657,
    fullImage: BillSplitterFull,
    fullWidth: 1920,
    fullHeight: 1051,
    heading: "Bill Splitter",
    description:
      "A bill splitter web app that tracks shared expenses and keeps a history of transactions among friends. It includes settled and unsettled sections to clearly show who has paid or still owes money.",
    techStack: ["ReactJs", "TypeScript", "Supabase"],
    github: "https://github.com/ankitsensei/Bill-Splitter-with-History",
    liveLink: "https://bill-splitter-with-history.vercel.app",
    category: "Frontend",
    year: "2024",
  },
];
