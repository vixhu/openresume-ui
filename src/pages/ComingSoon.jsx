import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3, Sparkles, Volume2 } from "lucide-react";
import "./ComingSoon.css";

/* ── Synced data: name, gender, and avatar style ─── */
const PEOPLE = [
  { name: "aarav", gender: "m", style: "adventurer" },
  { name: "ananya", gender: "f", style: "avataaars" },
  { name: "vivaan", gender: "m", style: "big-ears" },
  { name: "diya", gender: "f", style: "lorelei" },
  { name: "arjun", gender: "m", style: "open-peeps" },
  { name: "priya", gender: "f", style: "notionists" },
  { name: "krishna", gender: "m", style: "personas" },
  { name: "meera", gender: "f", style: "micah" },
  { name: "rohan", gender: "m", style: "pixel-art" },
  { name: "kavya", gender: "f", style: "adventurer-neutral" },
  { name: "dhruv", gender: "m", style: "big-smile" },
  { name: "saanvi", gender: "f", style: "fun-emoji" },
  { name: "kabir", gender: "m", style: "dylan" },
  { name: "isha", gender: "f", style: "croodles" },
  { name: "ishaan", gender: "m", style: "thumbs" },
  { name: "neha", gender: "f", style: "lorelei-neutral" },
  { name: "raj", gender: "m", style: "avataaars-neutral" },
  { name: "riya", gender: "f", style: "big-ears-neutral" },
  { name: "dev", gender: "m", style: "toon-head" },
  { name: "lakshmi", gender: "f", style: "notionists-neutral" },
  { name: "vikram", gender: "m", style: "miniavs" },
  { name: "pooja", gender: "f", style: "croodles-neutral" },
  { name: "amit", gender: "m", style: "pixel-art-neutral" },
  { name: "sara", gender: "f", style: "personas" },
  { name: "karan", gender: "m", style: "big-ears" },
  { name: "aadhya", gender: "f", style: "adventurer" },
  { name: "harsh", gender: "m", style: "open-peeps" },
  { name: "nisha", gender: "f", style: "micah" },
  { name: "gautam", gender: "m", style: "dylan" },
  { name: "radha", gender: "f", style: "lorelei" },
  { name: "nikhil", gender: "m", style: "big-smile" },
  { name: "sita", gender: "f", style: "avataaars" },
  { name: "reyansh", gender: "m", style: "thumbs" },
  { name: "parvati", gender: "f", style: "fun-emoji" },
  { name: "sai", gender: "m", style: "notionists" },
  { name: "arnav", gender: "m", style: "croodles" },
  { name: "rahul", gender: "m", style: "adventurer-neutral" },
  { name: "vihaan", gender: "m", style: "toon-head" },
  { name: "ayaan", gender: "m", style: "personas" },
  { name: "aditya", gender: "m", style: "miniavs" },
];

/** Build a DiceBear URL with gender-appropriate options per style */
function buildAvatarUrl({ name, gender, style }) {
  const base = `https://api.dicebear.com/9.x/${style}/svg?seed=${name}`;
  const male = gender === "m";

  // Style-specific gender hints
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
  const [index, setIndex] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(
    () => !!window.__drumrollStarted
  );

  // Single timer drives both avatar and name
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % PEOPLE.length);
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

  const person = PEOPLE[index];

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
            key={index}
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
          [you have been early access, cuz you're special to me]
        </motion.p>

        {/* Claim button — synced with avatar */}
        <motion.div className="claim-block" variants={itemVariants}>
          <span className="claim-label">Claim your page</span>
          <div className="claim-url-row">
            <span className="claim-domain">openresume.pro/</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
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
