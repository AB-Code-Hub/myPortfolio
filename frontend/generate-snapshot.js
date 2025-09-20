// my-portfolio/generate-snapshot.js

import axios from "axios";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// IMPORTANT: Replace this with your DEPLOYED backend URL
const API_URL = "http://localhost:5000/api/v1";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SNAPSHOT_PATH = path.resolve(__dirname, "public", "snapshot.json");

console.log("Attempting to generate project data snapshot...");

const generateSnapshot = async () => {
  try {
    // 1. Fetch data from the live backend API
    const response = await axios.get(`${API_URL}/projects`);
    const projects = response.data;

    if (!projects || projects.length === 0) {
      console.warn(
        "Warning: Fetched no projects. Snapshot will be an empty array."
      );
    }

    // 2. Write the fetched data to a static JSON file in the 'public' folder
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(projects, null, 2));

    console.log(
      `✅ Successfully generated snapshot with ${projects.length} projects.`
    );
  } catch (error) {
    console.error("❌ Failed to generate project snapshot.");
    console.error("Error:", error.message);
    // Exit with an error code to potentially stop the build process
    process.exit(1);
  }
};

generateSnapshot();
