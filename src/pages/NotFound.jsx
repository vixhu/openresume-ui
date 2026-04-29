import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <main className="not-found-wrap">
      <div className="not-found-grid" />

      <motion.section
        className="not-found-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="not-found-avatar" variants={itemVariants}>
          <motion.img
            key={`${avatarIndex}-${seed}`}
            src={`https://api.dicebear.com/7.x/${currentStyle}/svg?seed=${seed}`}
            alt="rotating avatar"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.h1 className="not-found-title" variants={itemVariants}>
          Page not found
        </motion.h1>

        <motion.p className="not-found-subtitle" variants={itemVariants}>
          The page you're looking for doesn't exist or has been moved.
        </motion.p>

        <motion.button
          className="not-found-btn"
          onClick={() => navigate("/")}
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft size={16} />
          Back to home
        </motion.button>

        <motion.div className="not-found-footer" variants={itemVariants}>
          beta.openresume.pro
        </motion.div>
      </motion.section>
    </main>
  );
}
