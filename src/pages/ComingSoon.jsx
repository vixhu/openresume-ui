import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3, Sparkles } from "lucide-react";
import "./ComingSoon.css";

const AVATAR_STYLES = [
  "adventurer",
  "adventurer-neutral",
  "avataaars",
  "avataaars-neutral",
  "big-ears",
  "big-ears-neutral",
  "big-smile",
  "croodles",
  "croodles-neutral",
  "dylan",
  "fun-emoji",
  "lorelei",
  "lorelei-neutral",
  "micah",
  "miniavs",
  "notionists",
  "notionists-neutral",
  "open-peeps",
  "personas",
  "pixel-art",
  "pixel-art-neutral",
  "thumbs",
];

function RotatingAvatarSquare() {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [seed, setSeed] = useState(Math.random().toString(36).substring(7));

  useEffect(() => {
    const interval = setInterval(() => {
      setAvatarIndex((prev) => (prev + 1) % AVATAR_STYLES.length);
      setSeed(Math.random().toString(36).substring(7));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentStyle = AVATAR_STYLES[avatarIndex];

  return (
    <div className="rotating-avatar-square">
      <AnimatePresence mode="wait">
        <motion.img
          key={`${avatarIndex}-${seed}`}
          src={`https://api.dicebear.com/7.x/${currentStyle}/svg?seed=${seed}`}
          alt={`${currentStyle} avatar style`}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      </AnimatePresence>
    </div>
  );
}

export default function ComingSoon() {
  const audioRef = useRef(null);
  const [audioStarted, setAudioStarted] = useState(false);

  /* Try to autoplay; browsers may block until user interacts */
  useEffect(() => {
    const audio = new Audio("/drumroll.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    audio.play().then(() => setAudioStarted(true)).catch(() => {});

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  /* Fallback: start on first click anywhere */
  const startAudio = useCallback(() => {
    if (!audioStarted && audioRef.current) {
      audioRef.current.play().then(() => setAudioStarted(true)).catch(() => {});
    }
  }, [audioStarted]);

  useEffect(() => {
    if (!audioStarted) {
      document.addEventListener("click", startAudio, { once: true });
      return () => document.removeEventListener("click", startAudio);
    }
  }, [audioStarted, startAudio]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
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
    <main className="coming-wrap">
      <div className="coming-grid" />
      <div className="coming-orb coming-orb--one" />
      <div className="coming-orb coming-orb--two" />

      <RotatingAvatarSquare />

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
          OpenResume is getting a fresh upgrade.
        </motion.h1>

        <motion.p className="coming-subtitle" variants={itemVariants}>
          We are polishing a faster, smarter resume experience. Stay tuned for
          the new launch.
        </motion.p>

        <motion.div className="coming-footer" variants={itemVariants}>
          <Sparkles size={14} />
          <span>Built with the OpenResume design system</span>
        </motion.div>
      </motion.section>
    </main>
  );
}
