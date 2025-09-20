🚀 Dynamic Developer Portfolio - Full-Stack CMS
A high-performance, full-stack developer portfolio with a custom-built Content Management System (CMS). This project features a stunning, animated frontend and a robust backend, allowing for dynamic project management without ever touching the frontend code.

➡️ View the Live Portfolio Here
🤫 Admin Panel Login


✨ About The Project
This project was built from the ground up to be more than just a static showcase. It's a complete content management system designed to solve the real-world problem of keeping a portfolio updated. The entire application is architected to be fast, secure, and easily maintainable.

Key Features:
💎 Stunning Frontend: A beautiful, fully responsive interface built with React and styled with Tailwind CSS.

🎬 Smooth Animations: Engaging and professional user experience powered by Framer Motion.

⚙️ Full-Stack Architecture: A decoupled frontend deployed on Vercel and a Node.js/Express backend on Render.

🔑 Secure Admin Panel: A private /admin route with password protection for managing portfolio content.

📝 Full CRUD Functionality: Create, Read, Update, and Delete projects directly from the admin dashboard.

☁️ Secure Image Uploads: Direct, signed image uploads to Cloudinary, ensuring the backend only handles secure, lightweight data. The system also intelligently deletes old images upon update.

⚡ High-Performance Hydration Strategy: Solves the "cold start" problem of free-tier backends. The site loads instantly from a static snapshot and then quietly "hydrates" with the latest data in the background, ensuring a sub-second load time for every visitor.

🛠️ Built With
The project leverages a modern, MERN-based stack and industry-standard deployment services.

Category

Technology / Service

Frontend

React, Vite, Tailwind CSS, Framer Motion, Axios, React Router

Backend

Node.js, Express.js

Database

MongoDB Atlas, Mongoose

Image Hosting

Cloudinary

Deployment

Frontend: Vercel, Backend: Render

Utilities

dotenv, cors, bcrypt (if adding user accounts)

🚀 Getting Started
To get a local copy up and running, follow these simple steps.

Prerequisites
Node.js (v18 or later)

npm

Git

1. Set Up the Backend
# Clone the backend repository
git clone [https://github.com/AB-Code-Hub/portfolio-backend.git](https://github.com/AB-Code-Hub/portfolio-backend.git)

# Navigate into the directory
cd portfolio-backend

# Install NPM packages
npm install

# Create a .env file in the root and add the required variables (see below)

# Run the server
node server.js

2. Set Up the Frontend
# Clone the frontend repository in a separate terminal
git clone [https://github.com/AB-Code-Hub/myPortfolio](https://github.com/AB-Code-Hub/myPortfolio.git)

# Navigate into the directory
cd my-portfolio

# Install NPM packages
npm install

# Create a .env file in the root and add the required variables (see below)

# Manually generate the snapshot for the dev environment
# (Ensure your local backend is running first!)
node ./generate-snapshot.js

# Run the development server
npm run dev

Environment Variables
You will need to create a .env file in the root of both the portfolio-backend and my-portfolio directories.

portfolio-backend/.env:

MONGO_URI="Your MongoDB connection string"
ADMIN_PASSWORD="Your chosen secret password for the admin panel"
CLOUDINARY_CLOUD_NAME="Your Cloudinary cloud name"
CLOUDINARY_API_KEY="Your Cloudinary API key"
CLOUDINARY_API_SECRET="Your Cloudinary API secret"

my-portfolio/.env:

VITE_CLOUDINARY_CLOUD_NAME="Your Cloudinary cloud name"
VITE_CLOUDINARY_API_KEY="Your Cloudinary API key"

📞 Contact
Bilal Chaudhary – [https://www.instagram.com/bilal_chaudhary_0786_?igsh=MWpwcml6eG81MWJxaA==] – mobilal560@gmail.com

Project Link: https://github.com/AB-Code-Hub/myPortfolio