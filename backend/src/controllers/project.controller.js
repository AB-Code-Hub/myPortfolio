import Project from "../models/project.model.js";
import { createProjectValidation } from "../validation/project.validation.js";
import { v2 as cloudinary } from "cloudinary";
import {
  CLODINARY_API_SECRET,
  CLOUDINARY_API_KEY,
  CLOUDINARY_CLOUD_NAME,
} from "../utils/env.js";
import { getPublicIdFromUrl } from "../utils/getPublicIdFromUrl.js";

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLODINARY_API_SECRET,
});

const fetchProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    if (!projects)
      return res.status(404).json({ message: "No projects found" });
    return res.status(200).json(projects);
  } catch (error) {
    console.error("Error fetching projects:", err.message);
    // Send a 500 status code if there's a server error
    res.status(500).json({ message: "Server Error" });
  }
};

const createProject = async (req, res) => {
  const { error } = createProjectValidation(req.body);

  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const { title, description, imageUrl, tags, liveLink, githubLink } =
      req.body;

    const newProject = await Project.create({
      title,
      description,
      imageUrl,
      tags,
      liveLink,
      githubLink,
    });

    if (!newProject) {
      return res.status(400).json({ message: "failed to create project" });
    }

    return res
      .status(201)
      .json({ newProject, message: "project created successfully" });
  } catch (error) {
    console.error("Error creating project:", err.message);
    res.status(500).json({ message: "Server Error" });
  }
};

const signUpload = async (req, res) => {
  const timestamp = Math.round(new Date().getTime() / 1000);

  try {
    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp: timestamp,
      },
      CLODINARY_API_SECRET
    );

    return res.json({
      signature: signature,
      timestamp: timestamp,
    });
  } catch (error) {
    console.error("Error signing upload request:", error);
    res.status(500).json({ message: "Could not sign upload request." });
  }
};

const deleteProject = async (req, res) => {
  if (!req.params?.id) {
    return res.status(401).json({ message: "please provide project ID" });
  }
  try {
    const project = await Project.findById(req.params?.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await project.deleteOne();

    return res.status(200).json({ message: "Project deleted sucessfully" });
  } catch (error) {
    console.error("Error deleting project:", err.message);
    res.status(500).json({ message: "Server Error" });
  }
};

const updateProject = async (req, res) => {
  const {
    title,
    description,
    imageUrl,
    tags,
    liveLink,
    githubLink,
    oldImageUrl,
  } = req.body;

  try {
    if (oldImageUrl && oldImageUrl !== imageUrl) {
      const publicId = getPublicIdFromUrl(oldImageUrl);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }
  } catch (error) {
    console.error("failed to delete old image ", err);
    return res.status(500).json({ message: "failed to delete old image" });
  }

  const updateFields = {
    title,
    description,
    imageUrl,
    tags,
    liveLink,
    githubLink,
  };

  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params?.id,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res
        .status(404)
        .json({ message: "Project not found or Project updation failed" });
    }

    return res.status(200).json(updatedProject);
  } catch (error) {
    console.error("Error updating project:", err.message);
    res.status(500).json({ message: "Server Error" });
  }
};

export {
  createProject,
  fetchProjects,
  signUpload,
  deleteProject,
  updateProject,
};
