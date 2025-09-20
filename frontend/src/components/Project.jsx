// src/components/Projects.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import axios from "axios";


// Project data
// const projects = [
//   {
//     id: 1,
//     title: "Appointme",
//     description: "A full-stack, responsive appointment booking application. This system allows clients to book available time slots and provides an admin panel for managing appointments and schedules.",
//     imageUrl: appointMe,
//     tags: ["React", "jwt", "zustand", "date-fns", "react-hot-toast", "react-day-picker", "express js", "mongoDB", "nodemailer", "Tailwind CSS", "Framer Motion"],
//     liveLink: "https://appointme-indol.vercel.app/",
//     githubLink: "https://github.com/AB-Code-Hub/appointMe.git",
//   },
//   {
//     id: 2,
//     title: "Pixel Plate",
//     description: "A full-stack, responsive web application for discovering, creating, and organizing recipes. This platform features a dynamic meal planner and an automated shopping list generator.",
//     imageUrl: recipeMealPlanner,
//     tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion", "zustand", "cloudinary"],
//     liveLink: "https://recipefrontend-kwaf.onrender.com",
//     githubLink: "https://github.com/AB-Code-Hub/RecipeMealPlanner.git",
//   },
//   {
//     id: 3,
//     title: "Portfolio Website",
//     description: "A modern, responsive portfolio website built with React and Framer Motion animations, showcasing my work and skills in a visually appealing way with smooth transitions and optimized performance.",
//     imageUrl: protfolio,
//     tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Responsive Design", "lucide-react", "react-scroll"],
//     liveLink: "#",
//     githubLink: "#",
//   },
//   {
//     id: 4,
//     title: "TourTube",
//     description: "A video sharing platform where users can upload, watch, like, share, create playlists of videos, comment on videos, and tweet about them.",
//     imageUrl: tourtube,
//     tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion", "Context API"],
//     liveLink: "https://frontend-yvvw.onrender.com/",
//     githubLink: "https://github.com/AB-Code-Hub/tourTube.git",
//   },
// ];

// Animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const API_URL = `${import.meta.env.VITE_API_URL}/projects`;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

// The improved useEffect hook
useEffect(() => {
  const initializeProjects = async () => {
    // 1. A local variable to track the outcome of the snapshot fetch.
    // This is more reliable than checking the 'projects' state.
    let snapshotSucceeded = false;

    try {
      // --- Step A: Attempt to load the fast, static snapshot ---
      const snapshotResponse = await fetch("/snapshot.json");
      if (!snapshotResponse.ok) {
        // Handle cases where the file exists but there's a server error (e.g., 500)
        throw new Error(`Snapshot fetch failed with status ${snapshotResponse.status}`);
      }
      const snapshotProjects = await snapshotResponse.json();
      setProjects(snapshotProjects);
      snapshotSucceeded = true; // Mark as successful
    } catch (error) {
      console.error("Could not load static snapshot:", error);
      // Don't set an error yet; we'll let the live API try.
    }

    try {
      // --- Step B: Attempt to hydrate with fresh data from the live API ---
      const liveResponse = await axios.get(API_URL);
      setProjects(liveResponse.data); // This will overwrite the snapshot data
      setError(null); // Clear any previous errors if this succeeds
    } catch (liveError) {
      console.error("Failed to hydrate projects from live API:", liveError);
      // 2. Only set a user-facing error if BOTH the snapshot AND the live API failed.
      if (!snapshotSucceeded) {
        setError("Failed to load projects. Please try again later.");
      }
      // If the snapshot succeeded but the live API failed, we don't show an error.
      // The user will just see the slightly older data, which is a graceful failure.
    } finally {
      // 3. A single, final `setLoading(false)` runs only after both attempts are complete.
      setLoading(false);
    }
  };

  initializeProjects();
}, []); // The empty dependency array is correct. 

  // useEffect(() => {
  //   const fetchProjects = async () => {
  //     try {
  //       const response = await axiosClient.get("/projects");
  //       setProjects(response?.data);
  //       setError(null);
  //     } catch (error) {
  //       console.error("Failed to fetch projects:", err);
  //       setError("Failed to load projects. Please try again later.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchProjects();
  // }, []);

  if (loading) {
    return (
      <section
        id="projects"
        className="py-20 md:py-32 bg-[#0a0a0a] text-center"
      >
        <p className="text-xl text-gray-400">Loading projects...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section
        id="projects"
        className="py-20 md:py-32 bg-[#0a0a0a] text-center"
      >
        <p className="text-xl text-red-400">{error}</p>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-sky-900/10 to-transparent"></div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-6xl opacity-30"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mb-4"></div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work showcasing full-stack development
            capabilities
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects?.map((project) => (
            <motion.div
              key={project._id}
              className="group bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-900/20"
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              {/* Project image */}
              <div className="overflow-hidden relative">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Action buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-900/80 hover:bg-slate-900 p-2 rounded-full transition-colors"
                    aria-label="View code on GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-sky-600 hover:bg-sky-500 p-2 rounded-full transition-colors"
                    aria-label="View live demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              {/* Project content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-sky-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 flex-grow text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-sky-300 bg-sky-900/30 px-3 py-1 rounded-full border border-sky-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors group/link"
                  >
                    View Live Demo
                    <ArrowRight
                      size={16}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-300 transition-colors"
                    aria-label="GitHub repository"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-400 mb-6">
            Interested in seeing more of my work?
          </p>
          <motion.a
            href="https://github.com/AB-Code-Hub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-gray-200 rounded-lg border border-slate-600 transition-colors group/cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            View All Projects on GitHub
            <ArrowRight
              size={16}
              className="group-hover/cta:translate-x-1 transition-transform"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
