import { useState } from "react";
import { useMotionValueEvent } from "framer-motion";

export const AVATAR = "/aishwarya-avatar.png?v=3";
export const EMAIL = "aishwaryasudhakar12@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/aishwaryasudhakar01/";

export const STOPS = [
  { id: "ctr", W: 220, dwell: [0.12, 0.16], at: 0.14, en: "CTR, Malleshwaram", kn: "ಸಿಟಿಆರ್, ಮಲ್ಲೇಶ್ವರಂ", eta: "10 min", here: "Benne Dosa time",
    app: "Notes", icon: "notes", pose: "/avatar/ctr.png", off: "Okay, off to HSR Layout.",
    text: "Note to self. Benne dosa first, big ideas after. The best products feel like talking to a friend, so keep it simple." },
  { id: "hsr", W: 400, dwell: [0.29, 0.33], at: 0.31, en: "HSR Layout", kn: "ಎಚ್‌ಎಸ್‌ಆರ್ ಲೇಔಟ್", eta: "25 min", here: "Coffee at Subko",
    app: "LinkedIn · New post", icon: "linkedin", pose: "/avatar/hsr.png", off: "Okay, off to Uber.",
    text: "Writing this from HSR Layout with a Subko coffee in hand. Some of my best thinking happens on the move, so I just speak it." },
  { id: "uber", W: 600, dwell: [0.49, 0.53], at: 0.51, en: "Uber, Sarjapur Road", kn: "ಊಬರ್, ಸರ್ಜಾಪುರ ರಸ್ತೆ", eta: "Heavy traffic", here: "4:00 pm · Drizzle",
    app: "Email", icon: "mail", pose: "/avatar/uber.png", off: "Okay, off to the airport.",
    text: "Hi team, stuck on Sarjapur Road in the rain, so I dictated this from the auto. Running a few minutes late, but the notes are ready." },
  { id: "blr", W: 800, dwell: [0.66, 0.72], at: 0.69, en: "Kempegowda Airport", kn: "ಕೆಂಪೇಗೌಡ ವಿಮಾನ ನಿಲ್ದಾಣ", eta: "Getting dark", here: "Dropped off · BLR → LAX",
    app: "WhatsApp", icon: "chat", pose: "/avatar/blr.png", off: "Okay, off to LA.",
    text: "Boarding now! Bengaluru to LA. I'll text you the moment I land. Save me some benne dosa." },
  { id: "ucla", W: 1100, dwell: [0.94, 1.01], at: 0.975, en: "UCLA, Los Angeles", eta: "Flight to LAX", here: "Landed in LA",
    app: "Email", icon: "mail", pose: "/avatar/ucla.png", off: "Okay, that's the ride. Keep scrolling.",
    text: "Hi Wispr Flow team, I just landed at UCLA and dictated this entire ride with Flow. I'd love to help build what's next." },
];

export const WORLD_IN = [0, 0.12, 0.16, 0.29, 0.33, 0.49, 0.53, 0.66, 0.72, 0.94, 1];
export const WORLD_OUT = [0, 220, 220, 400, 400, 600, 600, 800, 800, 1100, 1100];

export const DROP_OFF = 0.66;

export const stopIndexAt = (p) => STOPS.findIndex((s) => p >= s.dwell[0] && p < s.dwell[1]);

export const useProgressValue = (progress, fn, initial) => {
  const [val, setVal] = useState(initial);
  useMotionValueEvent(progress, "change", (v) => setVal(fn(v)));
  return val;
};
