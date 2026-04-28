import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3, Sparkles, Volume2 } from "lucide-react";
import "./ComingSoon.css";

/* ── Name pools by gender ────────────────────────── */
const MALE_NAMES = [
  "vichu", "akash", "arjun", "kiran", "nihad", "arun", "sagar",
  "sreeram", "achu", "sanju", "rithul", "anirudh", "adarsh", "harsh", "gautam",
  "nikhil", "reyansh", "sai", "arnav", "rahul", "vihaan", "ayaan",
  "aditya", "ravi", "elonmusk", "mark", "pranav", "varun", "vichu",
  "deepak", "sachin", "virat", "ankit", "tushar", "yash", "zuck",
  "ajay", "vijay", "sravan", "tarun", "hitesh", "sama", "manish",
];

const FEMALE_NAMES = [
  "rithu", "lakshmi", "namitha", "dhrisya", "arya", "saanvi", "isha",
  "neha", "riya", "lakshmi", "pooja", "sara", "aadhya", "nisha",
  "radha", "sita", "parvathi", "sneha", "shruti", "divya", "anjali",
  "swati", "tanvi", "kriti", "megha", "pallavi", "deepika", "aisha",
  "ritika", "simran", "komal", "bhavna", "jaya", "trisha", "kiara",
  "mira", "zara", "tara", "vani", "rani", "geeta", "sunita",
];

const AVATAR_STYLES = [
  "adventurer", "adventurer-neutral", "avataaars", "avataaars-neutral",
  "big-ears", "big-ears-neutral", "big-smile", "croodles", "croodles-neutral",
  "dylan", "fun-emoji", "lorelei", "lorelei-neutral", "micah", "miniavs",
  "notionists", "notionists-neutral", "open-peeps", "personas",
  "pixel-art", "pixel-art-neutral", "thumbs", "toon-head",
];

/** Pick a random item from an array */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Generate a random person (never the same combo twice in a row) */
function randomPerson(prev) {
  const gender = Math.random() < 0.5 ? "m" : "f";
  const names = gender === "m" ? MALE_NAMES : FEMALE_NAMES;
  let name, style;
  do {
    name = pick(names);
    style = pick(AVATAR_STYLES);
  } while (prev && name === prev.name && style === prev.style);
  return { name, gender, style };
}

/** Build a DiceBear URL with gender-appropriate options per style */
function buildAvatarUrl({ name, gender, style }) {
  const base = `https://api.dicebear.com/9.x/${style}/svg?seed=${name}`;
  const male = gender === "m";

  const opts = [];
  if (["avataaars", "avataaars-neutral"].includes(style)) {
    opts.push(`facialHairProbability=${male ? 60 : 0}`);
    if (!male) opts.push("top=longHair,longHairBigHair,longHairBob,longHairCurly,longHairStraight");
  }
  if (["adventurer", "adventurer-neutral"].includes(style)) {
    opts.push(`earringsProbability=${male ? 0 : 50}`);
  }
  if (["big-ears", "big-ears-neutral"].includes(style)) {
    opts.push(`hairProbability=100`);
  }
  if (["pixel-art", "pixel-art-neutral"].includes(style)) {
    if (!male) opts.push("hair=long01,long02,long03,long04,long05");
    else opts.push("hair=short01,short02,short03,short04,short05");
  }
  if (["open-peeps"].includes(style)) {
    if (male) opts.push("face=smile,cute,calm");
  }

  return opts.length ? `${base}&${opts.join("&")}` : base;
}

export default function ComingSoon() {
  const [person, setPerson] = useState(() => randomPerson(null));
  const [tick, setTick] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(
    () => !!window.__drumrollStarted
  );

  // Generate a new random person every second — never repeats
  useEffect(() => {
    const interval = setInterval(() => {
      setPerson((prev) => randomPerson(prev));
      setTick((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Poll to detect if index.html script started the audio
  useEffect(() => {
    if (audioPlaying) return;
    const poll = setInterval(() => {
      if (window.__drumrollStarted) {
        setAudioPlaying(true);
        clearInterval(poll);
      }
    }, 200);
    return () => clearInterval(poll);
  }, [audioPlaying]);

  const startAudio = useCallback(() => {
    if (audioPlaying) return;
    if (window.__audioCtx && window.__audioCtx.state === "suspended") {
      window.__audioCtx.resume().catch(() => { });
    }
    const audio = window.__drumroll;
    if (audio) {
      audio.play().then(() => {
        window.__drumrollStarted = true;
        setAudioPlaying(true);
      }).catch(() => { });
    }
  }, [audioPlaying]);

  useEffect(() => {
    startAudio();
  }, [startAudio]);


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <main className="coming-wrap" onClick={startAudio} onTouchStart={startAudio}>
      {!audioPlaying && (
        <motion.div
          className="audio-start-hint"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <Volume2 size={16} />
          <span>Tap anywhere to start</span>
        </motion.div>
      )}

      <div className="coming-grid" />
      <div className="coming-orb coming-orb--one" />
      <div className="coming-orb coming-orb--two" />

      {/* Synced avatar square */}
      <div className="rotating-avatar-square">
        <AnimatePresence mode="wait">
          <motion.img
            key={tick}
            src={buildAvatarUrl(person)}
            alt={`${person.name} avatar`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>

      <motion.section
        className="coming-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="coming-pill" variants={itemVariants}>
          <Clock3 size={14} />
          Launching Soon
        </motion.span>

        <motion.h1 className="coming-title" variants={itemVariants}>
          OpenResume will be live soon for testing.
        </motion.h1>

        <motion.p className="coming-subtitle" variants={itemVariants}>
          [you've been given early access, cuz you're special to me]
        </motion.p>

        {/* Claim button — synced with avatar */}
        <motion.div className="claim-block" variants={itemVariants}>
          <span className="claim-label">Claim your page</span>
          <div className="claim-url-row">
            <span className="claim-domain">openresume.pro/</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={tick}
                className="claim-name"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {person.name}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div className="coming-footer" variants={itemVariants}>
          <Sparkles size={14} />
          <span>Build as a hobby by Vichu</span>
        </motion.div>
      </motion.section>
    </main>
  );
}
