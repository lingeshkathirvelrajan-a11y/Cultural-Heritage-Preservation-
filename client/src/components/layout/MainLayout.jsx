import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  in:      { opacity: 1, y: 0 },
  out:     { opacity: 0, y: -16 },
};

const pageTransition = { type: 'tween', ease: 'anticipate', duration: 0.35 };

const MainLayout = ({ children, noFooter = false }) => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <motion.main
      className="flex-1 pt-16"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.main>
    {!noFooter && <Footer />}
  </div>
);

export default MainLayout;
