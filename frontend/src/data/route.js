import { useState } from "react";
import { useMotionValueEvent } from "framer-motion";

export const AVATAR = "/aishwarya-avatar.png?v=3";
export const EMAIL = "aishwaryasudhakar12@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/aishwaryasudhakar01/";

export const STOPS = [
  { id: "ctr", W: 120, dwell: [0.12, 0.16], en: "CTR, Malleshwaram", kn: "ಸಿಟಿಆರ್, ಮಲ್ಲೇಶ್ವರಂ", eta: "10 min", here: "Benne Dosa time" },
  { id: "hsr", W: 280, dwell: [0.29, 0.33], en: "HSR Layout", kn: "ಎಚ್‌ಎಸ್‌ಆರ್ ಲೇಔಟ್", eta: "25 min", here: "Coffee at Sabco" },
  { id: "uber", W: 470, dwell: [0.49, 0.53], en: "Uber, Sarjapur Road", kn: "ಊಬರ್, ಸರ್ಜಾಪುರ ರಸ್ತೆ", eta: "Heavy traffic", here: "4:00 pm · Drizzle" },
  { id: "blr", W: 640, dwell: [0.66, 0.72], en: "Kempegowda Airport", kn: "ಕೆಂಪೇಗೌಡ ವಿಮಾನ ನಿಲ್ದಾಣ", eta: "Getting dark", here: "Dropped off · BLR → LAX" },
  { id: "ucla", W: 960, dwell: [0.94, 1.01], en: "UCLA, Los Angeles", kn: "ಯುಸಿಎಲ್ಎ, ಲಾಸ್ ಏಂಜಲೀಸ್", eta: "Flight to LAX", here: "Sunrise landing" },
];

export const WORLD_IN = [0, 0.12, 0.16, 0.29, 0.33, 0.49, 0.53, 0.66, 0.72, 0.94, 1];
export const WORLD_OUT = [0, 120, 120, 280, 280, 470, 470, 640, 640, 960, 960];

export const DROP_OFF = 0.675;

export const stopIndexAt = (p) => STOPS.findIndex((s) => p >= s.dwell[0] && p < s.dwell[1]);

export const useProgressValue = (progress, fn, initial) => {
  const [val, setVal] = useState(initial);
  useMotionValueEvent(progress, "change", (v) => setVal(fn(v)));
  return val;
};
