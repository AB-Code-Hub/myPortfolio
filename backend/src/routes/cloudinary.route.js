import express from "express";
import { checkAuth } from "../middlewares/auth.middleware.js";
import { signUpload } from "../controllers/project.controller.js";

const router = express.Router();



router.post('/sign-upload', checkAuth, signUpload)

export default router
