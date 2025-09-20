import { app } from "./app.js";
import { connectDB } from "./utils/db.js";
import { PORT } from "./utils/env.js";
const port = PORT || 7860;

try {
    await connectDB()
    console.log("DB connected")
} catch (error) {
    console.log("connecting to db failed", error);
}

try {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })
} catch (error) {
    console.error("error in starting server", error)
}