import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },

    description: {
        type: String,
        required: true,
        trim: true,
    
    },

    imageUrl: {
        type: String,
        required: true,
        trim: true,
    
    },

    tags: {
        type: [String],
        required: true,
    },

    liveLink: {
        type: String,
        required: true,
    },
    githubLink: {
        type: String,
        required: true,
    }

}, {timestamps: true})

const Project = mongoose.model("Project", projectSchema);

export default Project