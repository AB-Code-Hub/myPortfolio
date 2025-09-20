import dotenv from "dotenv";

dotenv.config();

export const {
  PORT,
  MONGO_URI,
  CLODINARY_API_SECRET,
  CLOUDINARY_API_KEY,
  CLOUDINARY_CLOUD_NAME,
} = process.env;
