// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Heart, 
  ArrowUp,
  Calendar,
  MapPin,
  Instagram,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative bg-gradient-to-b from-slate-900 to-slate-800 pt-16 pb-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-sky-900/10 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-6xl opacity-20"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand section */}
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Bilal Chaudhary
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Full-Stack Developer passionate about creating innovative web solutions 
              and exceptional user experiences. Let's build something amazing together.
            </p>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <div className="flex items-center">
                <MapPin size={16} className="mr-2" />
                Ghaziabd (Uttar Pradesh), India
              </div>
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                Available for opportunities
              </div>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Navigation</h3>
            <ul className="space-y-3">
              {['home', 'about', 'projects', 'contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="text-gray-400 hover:text-sky-400 transition-colors cursor-pointer capitalize"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Let's Connect</h3>
            <div className="space-y-3">
              <a 
                href="mailto:mobilal560@gmail.com" 
                className="flex items-center text-gray-400 hover:text-sky-400 transition-colors"
              >
                <Mail size={18} className="mr-3" />
               mobilal560@gmail.com
              </a>
              <div className="flex gap-4 mt-4">
                <motion.a
                  href="https://github.com/AB-Code-Hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-slate-600 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/bilal_chaudhary_0786_?igsh=MWpwcml6eG81MWJxaA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Instagram size={20} />
                </motion.a>
                <motion.a
                  href="https://wa.me/qr/3LOAFUMX3ZZKD1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-blue-400 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageSquare size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 my-8"></div>

        {/* Bottom section */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center text-gray-500 text-sm">
            <span>Made with</span>
            <motion.span 
              className="mx-1 text-red-500"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={16} fill="currentColor" />
            </motion.span>
            <span>by Bilal• © {currentYear} All rights reserved</span>
          </div>
          
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-sky-400 transition-colors group"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to top
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;