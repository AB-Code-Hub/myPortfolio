import express from "express";
import cors from "cors";
import porjectRouter from "./routes/project.route.js";
import cloudinaryRouter from "./routes/cloudinary.route.js";



const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/v1/healtcheck", (req, res) => {
  return res.json({ message: "Portfolio API is healthy" });
});

app.use('/api/v1/projects', porjectRouter )
app.use('/api/v1/cloudinary', cloudinaryRouter)

export { app };
