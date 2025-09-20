// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Languages, 
  Server, 
  Database, 
  Code, 
  ShieldCheck,
  Cpu,
  Layout,
  GitBranch,
  Cloud
} from 'lucide-react';

// Skills data with categories
const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout size={20} className="text-sky-400" />,
    skills: [
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'React & Next.js', level: 85 },
      // { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Framer Motion', level: 80 },
    ]
  },
  {
    title: "Backend Development",
    icon: <Server size={20} className="text-green-400" />,
    skills: [
      { name: 'Node.js & Express', level: 88 },
      { name: 'REST APIs', level: 90 },
      // { name: 'GraphQL', level: 75 },
      { name: 'Authentication', level: 85 },
      { name: 'Serverless Functions', level: 80 },
    ]
  },
  {
    title: "Database & Tools",
    icon: <Database size={20} className="text-purple-400" />,
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'Git & GitHub', level: 85 },
      // { name: 'Docker', level: 75 },
      { name: 'AWS/Cloud Services', level: 70 },
    ]
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-sky-900/10 to-transparent"></div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-6xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full filter blur-6xl opacity-30"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Get to know my skills, experience, and what drives me as a developer
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Profile Summary */}
          <motion.div 
            className="lg:col-span-2 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center mr-4">
                <Cpu size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-100">My Journey</h3>
            </div>
            
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Hello! I'm Bilal, a passionate <span className="text-sky-400 font-medium">full-stack developer</span>My journey into web development started with a fascination for how things work on the internet, and it has evolved into a career where I can build meaningful applications that solve real-world problems.
              </p>
              
              <p className="text-lg leading-relaxed">
                I thrive in environments that challenge me to learn and adapt. Whether I'm designing a RESTful API, building a responsive frontend with React, or optimizing a database query, I bring a commitment to quality and a user-centric mindset.
              </p>
              
              <div className="bg-slate-700/30 p-5 rounded-xl border-l-4 border-sky-500">
                <p className="text-lg italic">
                  "I believe that great code is not just about functionality, but about creating experiences that feel seamless and intuitive to the user."
                </p>
              </div>
              
              <p className="text-lg leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying a good cup of coffee. I'm always eager to connect with other developers and collaborate on exciting projects.
              </p>
            </div>
          </motion.div>

          {/* Skills Overview */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-xl font-semibold text-gray-100 mb-6 flex items-center">
                <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center mr-3">
                  <GitBranch size={18} className="text-sky-400" />
                </div>
                Technical Expertise
              </h3>
              
              <div className="space-y-6">
                {skillCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="mb-6 last:mb-0">
                    <div className="flex items-center mb-3">
                      {category.icon}
                      <h4 className="ml-2 font-medium text-gray-200">{category.title}</h4>
                    </div>
                    
                    <div className="space-y-3">
                      {category.skills.map((skill, index) => (
                        <div key={index}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm text-gray-300">{skill.name}</span>
                            <span className="text-sm text-gray-400">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Call to action */}
            <motion.div 
              className="bg-gradient-to-r from-sky-700/30 to-blue-700/30 backdrop-blur-sm rounded-2xl p-6 border border-sky-500/30 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="text-lg font-semibold text-gray-100 mb-3">Let's Work Together</h4>
              <p className="text-gray-300 mb-4 text-sm">I'm always interested in new challenges and opportunities</p>
              <motion.a
                href="#contact"
                className="inline-block px-6 py-2 text-sm font-medium text-white bg-sky-600 rounded-lg hover:bg-sky-500 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;