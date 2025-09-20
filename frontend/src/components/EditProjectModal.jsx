import { useState, useEffect } from "react";
import axios from "axios";
import { X, Upload, Image, Type, FileText, Tag, Link, Github, Save, Loader, AlertCircle } from "lucide-react";
import axiosClient from "../api/apiClient";

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = import.meta.env.VITE_CLOUDINARY_API_KEY;
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

const EditProjectModal = ({ project, password, onClose, onProjectUpdated }) => {
  const [formData, setFormData] = useState({
    ...project,
    tags: project.tags.join(", "),
  });
  const [newImageFile, setNewImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData({ ...project, tags: project.tags.join(", ") });
    setNewImageFile(null);
    setImagePreview(null);
  }, [project]);

  const handleFormChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      let imageUrl = formData.imageUrl;

      if (newImageFile) {
        try {
          const signResponse = await axiosClient.post(
            `/cloudinary/sign-upload`,
            {},
            {
              headers: { Authorization: password },
            }
          );

          if (
            !signResponse.data ||
            typeof signResponse.data.signature !== "string" ||
            !signResponse.data.timestamp
          ) {
            console.error("Invalid signature response:", signResponse.data);
            throw new Error("Invalid signature response from server");
          }

          const { timestamp, signature } = signResponse.data;
          const cloudinaryFormData = new FormData();
          cloudinaryFormData.append("file", newImageFile);
          cloudinaryFormData.append("api_key", CLOUDINARY_API_KEY);
          cloudinaryFormData.append("timestamp", timestamp);
          cloudinaryFormData.append("signature", signature);

          const cloudinaryRes = await axios.post(
            CLOUDINARY_URL,
            cloudinaryFormData
          );

          if (!cloudinaryRes.data?.secure_url) {
            throw new Error("Failed to get secure URL from Cloudinary");
          }

          imageUrl = cloudinaryRes.data.secure_url;
        } catch (uploadError) {
          console.error("Image upload error:", uploadError);
          throw new Error("Failed to upload new image. Please try again.");
        }
      }

      const updatedProjectData = {
        ...formData,
        imageUrl,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
        oldImageUrl: newImageFile ? formData.imageUrl : null,
      };

      const response = await axiosClient.put(
        `/projects/${project._id}`,
        updatedProjectData,
        {
          headers: { Authorization: password },
        }
      );

      onProjectUpdated(response.data);
      onClose();
    } catch (err) {
      setError("Failed to update project. Please check your connection and try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-900/30 flex items-center justify-center">
              <Save className="text-sky-400" size={20} />
            </div>
            <h2 className="text-2xl font-semibold text-gray-100">Edit Project</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-slate-700/50"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Image size={18} />
                Current Image
              </label>
              <div className="rounded-lg overflow-hidden border border-slate-700/50">
                <img
                  src={formData.imageUrl}
                  alt="Current project"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Upload size={18} />
                Update Image (Optional)
              </label>
              <div className="flex flex-col gap-4">
                {imagePreview && (
                  <div className="rounded-lg overflow-hidden border border-slate-700/50">
                    <img
                      src={imagePreview}
                      alt="New preview"
                      className="w-full h-32 object-cover"
                    />
                  </div>
                )}
                <label className="cursor-pointer">
                  <div className="border-2 border-dashed border-slate-600/50 rounded-xl p-6 text-center hover:border-sky-400/50 transition-colors group">
                    <Upload className="mx-auto text-slate-400 group-hover:text-sky-400 mb-2" size={24} />
                    <p className="text-gray-400 group-hover:text-gray-300 text-sm">
                      {newImageFile ? newImageFile.name : "Click to upload new image"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG, WEBP up to 10MB
                    </p>
                  </div>
                  <input
                    type="file"
                    id="newImageFile"
                    name="newImageFile"
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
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
              onChange={handleFormChange}
              placeholder="Enter project title"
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
              onChange={handleFormChange}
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
              onChange={handleFormChange}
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
                onChange={handleFormChange}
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
                onChange={handleFormChange}
                placeholder="https://github.com/your-username/repo"
                required
                className="w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-gray-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none transition placeholder-gray-500"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300">
              <AlertCircle size={20} />
              <p>{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 border-t border-slate-700/50">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium rounded-xl disabled:opacity-50 transition-all duration-300 hover:from-sky-500 hover:to-blue-500"
            >
              {isSubmitting ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-slate-700/50 text-gray-300 font-medium rounded-xl hover:bg-slate-700 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProjectModal;