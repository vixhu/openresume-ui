import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./NotFound.css";

const AVATAR_STYLES = [
  "adventurer", "avataaars", "big-ears", "big-smile", "croodles",
  "dylan", "fun-emoji", "lorelei", "micah", "miniavs",
  "notionists", "open-peeps", "personas", "pixel-art", "thumbs",
];

export default function NotFound() {
  const navigate = useNavigate();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const style = AVATAR_STYLES[tick % AVATAR_STYLES.length];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <main className="notfound-wrap">
      <div className="notfound-grid" />
      <div className="notfound-orb notfound-orb--one" />
      <div className="notfound-orb notfound-orb--two" />

      {/* Rotating avatar square */}
      <div className="notfound-avatar-square">
        <AnimatePresence mode="wait">
          <motion.img
            key={tick}
            src={`https://api.dicebear.com/9.x/${style}/svg?seed=notfound-${tick}`}
            alt="avatar"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>

      <motion.section
        className="notfound-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="notfound-title" variants={itemVariants}>
          Page not found
        </motion.h1>

        <motion.p className="notfound-subtitle" variants={itemVariants}>
          The page you're looking for doesn't exist or has been moved.
        </motion.p>

        <motion.div className="notfound-actions" variants={itemVariants}>
          <button
            className="notfound-btn notfound-btn--primary"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={16} />
            Back to home
          </button>
        </motion.div>

        <motion.p className="notfound-footer" variants={itemVariants}>
          openresume.pro
        </motion.p>
      </motion.section>
    </main>
  );
}
