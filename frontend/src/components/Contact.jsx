// src/components/Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { 
  Send, 
  PartyPopper, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github,
  Twitter,
  Calendar,
  Instagram,
  MessageSquare
} from 'lucide-react';

const Contact = () => {
  const [state, handleSubmit] = useForm("mgvlbaar");
  const [isHovered, setIsHovered] = useState(false);

  if (state.succeeded) {
    return (
      <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-sky-900/10 to-transparent"></div>
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-6xl opacity-30"></div>
        
        <div className="container mx-auto px-6 max-w-2xl text-center relative z-10">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 mb-8">
              <PartyPopper size={48} className="text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
              Message Sent Successfully!
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Thank you for reaching out. I've received your message and will get back to you within 24 hours.
            </p>
            <motion.button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-gray-200 rounded-lg border border-slate-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send size={18} />
              Send Another Message
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-sky-900/10 to-transparent"></div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-6xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full filter blur-6xl opacity-30"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Let's Connect
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mb-4"></div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'm always open to new challenges and collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div>
              <h3 className="text-2xl font-semibold text-gray-100 mb-6 flex items-center">
                <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center mr-3">
                  <Mail size={20} className="text-sky-400" />
                </div>
                Get In Touch
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                  <Mail size={20} className="text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-200">Email</h4>
                    <a href="mailto:mobilal560@gmail.com" className="text-gray-400 hover:text-sky-400 transition-colors">
                     mobilal560@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                  <MapPin size={20} className="text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-200">Location</h4>
                    <p className="text-gray-400">Ghaziabad (Uttar Pradesh) India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                  <Calendar size={20} className="text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-200">Availability</h4>
                    <p className="text-gray-400">Open to new opportunities</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div>
              <h4 className="text-lg font-medium text-gray-200 mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <motion.a
                  href="https://www.instagram.com/bilal_chaudhary_0786_?igsh=MWpwcml6eG81MWJxaA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-sky-600 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Instagram size={20} />
                </motion.a>
                <motion.a
                  href="https://github.com/AB-Code-Hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href="https://wa.me/qr/3LOAFUMX3ZZKD1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-slate-700/50 flex items-center justify-center text-gray-300 hover:bg-blue-500 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageSquare size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
              <h3 className="text-2xl font-semibold text-gray-100 mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input 
                      id="name" 
                      type="text" 
                      name="name"
                      required
                      className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input 
                      id="email" 
                      type="email" 
                      name="email"
                      required
                      className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                      placeholder="john@example.com"
                    />
                    <ValidationError 
                      prefix="Email" 
                      field="email"
                      errors={state.errors}
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input 
                    id="subject" 
                    type="text" 
                    name="subject"
                    required
                    className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                    placeholder="Project Inquiry"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea 
                    id="message" 
                    name="message"
                    required
                    rows="5"
                    className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                    placeholder="Tell me about your project..."
                  ></textarea>
                  <ValidationError 
                    prefix="Message" 
                    field="message"
                    errors={state.errors}
                    className="text-red-400 text-sm mt-1"
                  />
                </div>
                
                <motion.button 
                  type="submit" 
                  disabled={state.submitting}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium px-8 py-4 rounded-xl disabled:opacity-50 transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onHoverStart={() => setIsHovered(true)}
                  onHoverEnd={() => setIsHovered(false)}
                >
                  <motion.div
                    animate={{ x: isHovered ? 3 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Send size={20} />
                  </motion.div>
                  {state.submitting ? 'Sending Message...' : 'Send Message'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;