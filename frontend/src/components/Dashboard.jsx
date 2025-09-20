// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import axiosClient from "../api/apiClient";
import {
  Upload,
  Plus,
  Image,
  Link,
  Github,
  Tag,
  Type,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader,
  Trash2,
  Eye,
  X,
  ExternalLink,
  Edit
} from "lucide-react";
import EditProjectModal from "./EditProjectModal";

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/hbaworks/image/upload";
const CLOUDINARY_API_KEY = import.meta.env.VITE_CLOUDINARY_API_KEY;

const Dashboard = ({ password }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    tags: "",
    liveLink: "",
    githubLink: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [projects, setProjects] = useState([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, project: null });
  const [previewModal, setPreviewModal] = useState({ isOpen: false, project: null });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axiosClient.get("/projects");
        setProjects(res?.data);
      } catch (err) {
        console.error("Failed to fetch projects for admin panel", err);
        setError("Could not load existing projects.");
      } finally {
        setIsLoadingProjects(false);
      }
    };
    fetchProjects();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setError("Please upload an image for the project");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const signResponse = await axiosClient.post(
        "/cloudinary/sign-upload",
        {},
        { headers: { Authorization: password } }
      );

      const { timestamp, signature } = signResponse.data;
      const cloudinaryFormData = new FormData();
      cloudinaryFormData.append("file", imageFile);
      cloudinaryFormData.append("api_key", CLOUDINARY_API_KEY);
      cloudinaryFormData.append("timestamp", timestamp);
      cloudinaryFormData.append("signature", signature);

      const cloudinaryRes = await axios.post(CLOUDINARY_URL, cloudinaryFormData);
      const imageUrl = cloudinaryRes.data?.secure_url;

      const projectData = {
        ...formData,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
        imageUrl: imageUrl,
      };

      const newProjectResponse = await axiosClient.post(
        "/projects",
        projectData,
        { headers: { Authorization: password } }
      );

      setProjects([newProjectResponse.data, ...projects]);
      setSuccess("Project added successfully!");
      setFormData({
        title: "",
        description: "",
        imageUrl: "",
        tags: "",
        liveLink: "",
        githubLink: "",
      });
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      setError("Failed to add project. Ensure the password is correct and try again.");
      console.error("Submission error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const openDeleteModal = (project) => {
    setDeleteModal({ isOpen: true, project });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, project: null });
  };

  const handleDelete = async () => {
    if (!deleteModal.project) return;

    try {
      await axiosClient.delete(`/projects/${deleteModal.project._id}`, {
        headers: { Authorization: password },
      });
      setProjects(projects.filter((p) => p?._id !== deleteModal.project._id));
      setSuccess("Project deleted successfully!");
      closeDeleteModal();
    } catch (err) {
      console.error("Failed to delete project:", err);
      setError("Failed to delete project. Check password or console.");
      closeDeleteModal();
    }
  };

  const openPreviewModal = (project) => {
    setPreviewModal({ isOpen: true, project });
  };

  const closePreviewModal = () => {
    setPreviewModal({ isOpen: false, project: null });
  };

   const handleOpenEditModal = (project) => {
    setSelectedProject(project);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedProject(null);
  };

   const handleProjectUpdated = (updatedProject) => {
    // Find the project in the list and replace it with the updated version
    setProjects(projects.map(p => (p._id === updatedProject._id ? updatedProject : p)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-gray-200 p-6 md:p-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mb-4">
            Project Dashboard
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Manage and add new projects to your portfolio with this admin interface
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Container */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-sky-900/30 flex items-center justify-center">
                <Plus className="text-sky-400" size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-gray-100">Add New Project</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Form fields remain the same as before */}
              {/* Image Upload */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <Image size={18} />
                  Project Image
                </label>
                
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  {imagePreview && (
                    <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden border border-slate-700/50">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  <label className="flex-1 cursor-pointer">
                    <div className="border-2 border-dashed border-slate-600/50 rounded-xl p-8 text-center hover:border-sky-400/50 transition-colors group">
                      <Upload className="mx-auto text-slate-400 group-hover:text-sky-400 mb-3" size={32} />
                      <p className="text-gray-400 group-hover:text-gray-300 mb-2">
                        {imageFile ? imageFile.name : "Click to upload project image"}
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG, WEBP up to 10MB
                      </p>
                    </div>
                    <input
                      type="file"
                      id="imageFile"
                      name="imageFile"
                      onChange={handleFileChange}
                      required
                      accept="image/*"
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <Type size={18} />
                  Project Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., E-Commerce Platform"
                  required
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                />
              </div>

              {/* Description */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <FileText size={18} />
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your project, its features, and technologies used..."
                  required
                  rows="4"
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500 resize-vertical"
                ></textarea>
              </div>

              {/* Tags */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <Tag size={18} />
                  Technologies & Tags
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB, Tailwind CSS (comma separated)"
                  required
                  className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                />
              </div>

              {/* Links */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <Link size={18} />
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    name="liveLink"
                    value={formData.liveLink}
                    onChange={handleChange}
                    placeholder="https://your-project.demo"
                    required
                    className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                  />
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <Github size={18} />
                    GitHub Repository
                  </label>
                  <input
                    type="url"
                    name="githubLink"
                    value={formData.githubLink}
                    onChange={handleChange}
                    placeholder="https://github.com/your-username/repo"
                    required
                    className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Status Messages */}
              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300">
                  <AlertCircle size={20} />
                  <p>{error}</p>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-3 p-4 bg-green-900/30 border border-green-700/50 rounded-xl text-green-300">
                  <CheckCircle size={20} />
                  <p>{success}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium px-8 py-4 rounded-xl disabled:opacity-50 transition-all duration-300 hover:from-sky-500 hover:to-blue-500 group"
              >
                {submitting ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Uploading Project...
                  </>
                ) : (
                  <>
                    <Plus size={20} />
                    Add Project
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Projects List */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
                <Eye className="text-purple-400" size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-gray-100">Existing Projects ({projects.length})</h2>
            </div>

            {isLoadingProjects ? (
              <div className="flex justify-center py-12">
                <Loader size={32} className="animate-spin text-sky-400" />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>No projects yet. Add your first project using the form.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {projects.map(project => (
                  <div key={project._id} className="bg-slate-700/30 p-4 rounded-lg border border-slate-600/50 hover:border-slate-500/50 transition-colors group">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-100 mb-1">{project.title}</h3>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-2">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.tags?.slice(0, 3).map((tag, index) => (
                            <span key={index} className="text-xs bg-sky-900/30 text-sky-300 px-2 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                          {project.tags?.length > 3 && (
                            <span className="text-xs bg-gray-700/50 text-gray-400 px-2 py-1 rounded-full">
                              +{project.tags.length - 3} more
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">
                          Created: {new Date(project.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => openPreviewModal(project)}
                          className="p-2 text-gray-400 hover:text-sky-400 hover:bg-sky-900/30 rounded-lg transition-colors"
                          aria-label={`Preview ${project.title}`}
                        >
                          <Eye size={18} />
                        </button>
                          <button
                          onClick={() => handleOpenEditModal(project)}
                          className="p-2 text-gray-400 hover:text-green-400 hover:bg-sky-900/30 rounded-lg transition-colors"
                          aria-label={`Edit ${project.title}`}
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => openDeleteModal(project)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/30 rounded-lg transition-colors"
                          aria-label={`Delete ${project.title}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>All projects will be displayed on your portfolio's projects section</p>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-100">Confirm Deletion</h3>
              <button
                onClick={closeDeleteModal}
                className="text-gray-400 hover:text-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete <strong>"{deleteModal.project?.title}"</strong>? This action cannot be undone.
            </p>
            
            <div className="flex gap-4 justify-end">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 text-gray-300 hover:text-gray-100 bg-slate-700/50 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors flex items-center gap-2"
              >
                <Trash2 size={18} />
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Preview Modal */}
      {previewModal.isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-100">Project Preview</h3>
              <button
                onClick={closePreviewModal}
                className="text-gray-400 hover:text-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            {previewModal.project && (
              <div className="space-y-6">
                <div className="rounded-lg overflow-hidden border border-slate-700/50">
                  <img 
                    src={previewModal.project.imageUrl} 
                    alt={previewModal.project.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-100 mb-2">Title</h4>
                  <p className="text-gray-300">{previewModal.project.title}</p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-100 mb-2">Description</h4>
                  <p className="text-gray-300">{previewModal.project.description}</p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-100 mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {previewModal.project.tags?.map((tag, index) => (
                      <span key={index} className="bg-sky-900/30 text-sky-300 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <a
                    href={previewModal.project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  <a
                    href={previewModal.project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    <Github size={18} />
                    GitHub Repository
                  </a>
                </div>
                
                <div className="pt-4 border-t border-slate-700/50">
                  <p className="text-sm text-gray-500">
                    Created: {new Date(previewModal.project.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
        {isEditModalOpen && (
        <EditProjectModal
          project={selectedProject}
          password={password}
          onClose={handleCloseEditModal}
          onProjectUpdated={handleProjectUpdated}
        />
      )}
    </div>
  );
};

export default Dashboard;