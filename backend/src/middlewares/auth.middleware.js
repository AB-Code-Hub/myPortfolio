// portfolio-backend/middleware/auth.middleware.js

const checkAuth = (req, res, next) => {
  // Get the password from the request headers
 try {
     const password = req.headers["authorization"];
   
     // Check if the provided password is null or doesn't match the one in our .env
     if (!password || password !== process.env.ADMIN_PASSWORD) {
       // If it doesn't match, send an "Unauthorized" error
       return res.status(401).json({ message: "Unauthorized: Access is denied" });
     }

     next();
 } catch (error) {
    console.error("failed to password authorization", error)
    return res.status(401).json({message: "password autorization failed"})
 }

  // If the password is correct, proceed to the next function (the route handler)
};

export { checkAuth };
