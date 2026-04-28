import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock3, Sparkles } from "lucide-react";
import "./ComingSoon.css";

function RotatingAvatarSquare() {
  const styles = [
    "adventurer",
    "adventurer-neutral",
    "avataaars",
    "avataaars-neutral",
    "big-ears",
    "big-ears-neutral",
    "big-smile",
    "bottts",
    "bottts-neutral",
    "croodles",
    "croodles-neutral",
    "dms",
    "dylan",
    "fun-emoji",
    "glass",
    "icons",
    "identicon",
    "initials",
    "initials-avatar",
    "joypixels",
    "micah",
    "miniavs",
    "notionists",
    "notionists-neutral",
    "open-peeps",
    "personas",
    "pixel-art",
    "pixel-art-neutral",
    "pixelartxl",
    "pixelartxl-neutral",
    "rings",
    "shapes",
    "thumbs",
  ];

  const [avatarIndex, setAvatarIndex] = useState(0);
  const [seed, setSeed] = useState(Math.random().toString(36).substring(7));

  useEffect(() => {
    const interval = setInterval(() => {
      setAvatarIndex((prev) => (prev + 1) % styles.length);
      setSeed(Math.random().toString(36).substring(7));
    }, 1000);

    return () => clearInterval(interval);
  }, [styles.length]);

  const currentStyle = styles[avatarIndex];

  return (
    <motion.div
      className="rotating-avatar-square"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      key={`${avatarIndex}-${seed}`}
    >
      <img
        src={`https://api.dicebear.com/7.x/${currentStyle}/svg?seed=${seed}`}
        alt="rotating avatar"
      />
    </motion.div>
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
      <RotatingAvatarSquare />

      <div className="coming-grid" />
      <div className="coming-orb coming-orb--one" />
      <div className="coming-orb coming-orb--two" />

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
