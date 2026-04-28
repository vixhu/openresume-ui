import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();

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

      <motion.section
        className="notfound-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="notfound-logo" variants={itemVariants}>
          <img src="/favicon.webp" alt="OpenResume logo" />
        </motion.div>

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
