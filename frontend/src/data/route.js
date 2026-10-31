import { useState } from "react";
import { useMotionValueEvent } from "framer-motion";

export const AVATAR = "/aishwarya-avatar.png?v=3";
export const EMAIL = "aishwaryasudhakar12@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/aishwaryasudhakar01/";
export const PORTFOLIO = "https://aishwaryas-portfolio.lovable.app";

export const STOPS = [
  { id: "ctr", W: 220, dwell: [0.12, 0.16], at: 0.14, en: "CTR, Malleshwaram", kn: "ಸಿಟಿಆರ್, ಮಲ್ಲೇಶ್ವರಂ", eta: "10 min", here: "Benne Dosa time",
    app: "Notes", icon: "notes", pose: "/avatar/ctr.png",
    text: [
      "Hi, I'm Aish, dictating over this dosa because Bangalore never does one thing at a time. Honestly, my life just feels better when things are in order. I turned that into a job in ops and build tools to speed things up for others.",
      "Growth is that, just bigger: find what's working, and help more people find it too.",
    ] },
  { id: "hsr", W: 400, dwell: [0.29, 0.33], at: 0.31, en: "HSR Layout", kn: "ಎಚ್‌ಎಸ್‌ಆರ್ ಲೇಔಟ್", eta: "25 min", here: "Coffee at Subko",
    app: "LinkedIn · New post", icon: "linkedin", pose: "/avatar/hsr.png",
    text: [
      "I first started as a data analyst intern at a startup here. I was the only technical person on the team, so I automated the team's metrics and dashboards with SQL and Python, saving about 10 hours a week. I also found what made calls convert 2.6x better.",
      "Then came the harder part: making people care. I led the client calls and walked them through what the numbers meant and how we got there.",
      "Insight only matters when someone acts on it.",
    ] },
  { id: "pune", W: 400, dwell: [0.355, 0.39], at: 0.3725, en: "Pune", mr: "पुणे", eta: "Quick detour", here: "Quick detour Pune",
    app: "PowerPoint", icon: "presentation", pose: "/avatar/pune.png",
    text: [
      "Short stint in Pune: consulting, government clients, smart city solutions. My mistake was telling every room the same story. Every stakeholder needed a different one.",
      "That's segmentation, and it's most of growth.",
    ] },
  { id: "uber", W: 600, dwell: [0.49, 0.53], at: 0.51, en: "Uber, Sarjapur Road", kn: "ಊಬರ್, ಸರ್ಜಾಪುರ ರಸ್ತೆ", eta: "Heavy traffic", here: "4:00 pm · Drizzle",
    app: "Email", icon: "mail", pose: "/avatar/uber.png", cabin: true,
    raw: [
      "Okay, email to the team. Hi team, today's my last day, and I wanted to share my, um, my Uber highlight reel before I go.",
      "First, I built the sales process for the B2B commute product from zero, turnaround went from five days to two and a half. Second, I noticed every request meant like a full day of stitching data by hand, so I built a Lovable tool that does it in three hours, and fifteen plus cities use it. Thanks for trusting me with both. Best, Aish.",
    ],
    text: [
      "Hi team,",
      "",
      "Today's my last day, and I wanted to share my Uber highlight reel before I go:",
      "",
      "- I built the sales process for a B2B commute product from zero, taking turnaround from 5 days to 2.5.",
      "- I noticed every request meant a full day of stitching data by hand, so I built a Lovable tool that does it in 3 hours. 15+ cities use it.",
      "",
      "Thanks for trusting me with both!",
      "",
      "Best,",
      "Aish",
    ] },
  { id: "blr", W: 800, dwell: [0.66, 0.72], at: 0.69, en: "Kempegowda Airport", kn: "ಕೆಂಪೇಗೌಡ ವಿಮಾನ ನಿಲ್ದಾಣ", eta: "Getting dark", here: "Dropped off · BLR → LAX",
    app: "WhatsApp", icon: "chat", pose: "/avatar/blr.png",
    incoming: "Wait, you actually quit Uber??",
    text: [
      "Scariest call I've ever made. I had autonomy, which most people wait years for, but you don't go from executor to thought leader by staying comfortable.",
      "So business school first.",
    ] },
  { id: "ucla", W: 1100, dwell: [0.94, 1.01], at: 0.975, en: "UCLA, Los Angeles", eta: "Flight to LAX", here: "Landed in LA",
    app: "Slack", icon: "slack", pose: "/avatar/ucla.png",
    text: [
      "Hi all, Aish here, your Lovable Campus Ambassador. Most PM projects end as a slide deck. I want ours to end as a live link.",
      "No results yet, just a plan: make Lovable part of the PM course so everyone ships something real.",
      "Who's building with me?",
    ] },
];

export const WORLD_IN = [0, 0.12, 0.16, 0.29, 0.33, 0.405, 0.49, 0.53, 0.66, 0.72, 0.94, 1];
export const WORLD_OUT = [0, 220, 220, 400, 400, 400, 600, 600, 800, 800, 1100, 1100];

export const DROP_OFF = 0.66;

export const stopIndexAt = (p) => STOPS.findIndex((s) => p >= s.dwell[0] && p < s.dwell[1]);

export const useProgressValue = (progress, fn, initial) => {
  const [val, setVal] = useState(initial);
  useMotionValueEvent(progress, "change", (v) => setVal(fn(v)));
  return val;
};
