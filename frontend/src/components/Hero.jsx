
import { motion } from 'framer-motion';

// Animation variants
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
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CiAgPHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPgogIDxwYXRoIGQ9Ik0zMCAzMG0tMjggMGEyOCwyOCAwIDEsMSA1NiwwYTI4LDI4IDAgMSwxIC01NiwwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIvPgo8L3N2Zz4=')]"></div>
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-sky-400/30 to-blue-600/30 rounded-full filter blur-6xl opacity-40 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-6xl opacity-40 animate-pulse-slow animation-delay-2000"></div>
      
      <div className="absolute inset-0 bg-[length:50px_50px] bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] opacity-30"></div>

      <motion.div
        className="text-center z-10 max-w-4xl px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="text-lg md:text-xl font-medium text-sky-400 mb-2 tracking-wide"
          variants={itemVariants}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-100 to-sky-300 py-2"
          variants={itemVariants}
        >
          Bilal Chaudhary
        </motion.h1>

        <motion.div
          className="mt-2 mb-6"
          variants={itemVariants}
        >
          <span className="text-xl md:text-2xl font-semibold text-gray-300 inline-flex items-center">
            Full-Stack Developer 
            <span className="mx-3 text-sky-400">•</span>
            <span className="text-gray-300">API & Database Enthusiast</span>
          </span>
        </motion.div>

        {/* Professional summary */}
        <motion.p
          className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed font-light"
          variants={itemVariants}
        >
          I create <span className="text-sky-400 font-medium">elegant solutions</span> to complex problems, 
          crafting digital experiences that users love and businesses value.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
          variants={itemVariants}
        >
          <motion.a
            href="#projects"
            className="relative group w-full sm:w-auto text-base font-medium text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl px-8 py-4 shadow-lg overflow-hidden"
            whileHover={{ 
              y: -3,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center justify-center">
              View My Work
              <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
          
          <motion.a
            href="/Bilal_Resume.pdf"
            download="Bilal_Resume.pdf"
            className="group w-full sm:w-auto text-base font-medium text-gray-200 bg-slate-800/60 hover:bg-slate-800/80 border border-slate-700 rounded-xl px-8 py-4 transition-all duration-300"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="flex items-center justify-center">
              Download Resume
              <svg className="ml-2 w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </span>
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute  bottom-8 md:bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-sm  text-gray-400 mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-2 bg-sky-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;