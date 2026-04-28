import { useState, useEffect } from "react";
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
  "toon-head",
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
          src={`https://api.dicebear.com/9.x/${currentStyle}/svg?seed=${seed}`}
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
          OpenResume will be live soon.
        </motion.h1>

        <motion.p className="coming-subtitle" variants={itemVariants}>
          Stay tuned for the launch.
        </motion.p>

        <motion.div className="coming-footer" variants={itemVariants}>
          <Sparkles size={14} />
          <span>Build as a hobby by Vichu</span>
        </motion.div>
      </motion.section>
    </main>
  );
}
