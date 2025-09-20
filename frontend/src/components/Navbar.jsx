// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Navigation links with optional dropdown items
  const navLinks = [
    { 
      name: "Home", 
      to: "home",
      type: "link"
    },
    { 
      name: "About", 
      to: "about",
      type: "link"
    },
    {
      name: "Projects",
      to: "projects",
      type: "link"
    },
    {
      name: "Contact",
      to: "contact",
      type: "link"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // You can implement dark/light mode switching logic here
    document.documentElement.classList.toggle('light-mode');
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <>
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'py-3 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/50 shadow-lg' 
            : 'py-5 bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="home" 
              smooth={true} 
              duration={500} 
              className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent cursor-pointer flex items-center"
            >
              <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700/50 flex items-center justify-center mr-2 backdrop-blur-sm">
                <span className="font-bold text-sky-400">B</span>
              </div>
            Bilal Chaudhary
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="text-gray-300 hover:text-sky-400 transition-colors cursor-pointer font-medium px-3 py-2 rounded-lg hover:bg-slate-800/50"
                  activeClass="text-sky-400 bg-slate-800/30"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            {/* Dark/Light Mode Toggle */}
            {/* <motion.button
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-gray-300 hover:text-sky-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button> */}
            
            {/* Resume Button */}
            <motion.a
              href="/Bilal_Resume.pdf"
              download="Bilal_Resume.pdf"
              className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg font-medium hover:from-sky-600 hover:to-blue-700 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(56, 189, 248, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-gray-300"
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />
            
            <motion.div
              className="fixed top-0 right-0 h-full w-80 max-w-full bg-slate-900/95 backdrop-blur-md border-l border-slate-800/50 z-50 md:hidden flex flex-col"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="p-6 border-b border-slate-800/50">
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                    Bilal Chaudhary
                  </div>
                  <button
                    onClick={toggleMenu}
                    className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center text-gray-300"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-4">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      variants={itemVariants}
                      initial="closed"
                      animate="open"
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={link.to}
                        spy={true}
                        smooth={true}
                        duration={500}
                        offset={-80}
                        className="block py-3 px-4 text-gray-300 hover:text-sky-400 hover:bg-slate-800/50 rounded-lg transition-colors font-medium"
                        activeClass="text-sky-400 bg-slate-800/30"
                        onClick={toggleMenu}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800/50">
                  <motion.a
                    href="/Bilal_Resume.pdf"
                    download="Bilal_Resume.pdf"
                    className="block w-full py-3 px-4 text-center bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg font-medium mb-4"
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleMenu}
                  >
                    Download Resume
                  </motion.a>
                  
                  {/* <div className="flex justify-center gap-4">
                    <motion.button
                      onClick={toggleDarkMode}
                      className="w-12 h-12 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-gray-300 hover:text-sky-400 transition-colors"
                      whileTap={{ scale: 0.9 }}
                      aria-label="Toggle dark mode"
                    >
                      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </motion.button>
                  </div> */}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;