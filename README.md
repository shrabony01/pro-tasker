# Pro-Tasker — Full-Stack MERN Project & Task Management Application

Pro-Tasker is a full-stack project and task management web application built with MongoDB, Express.js, React (Vite), and Node.js. Designed for individual productivity and structured workflows, it allows registered users to create dedicated project workspaces, manage tasks across statuses (`To Do`, `In Progress`, `Done`), filter progress in real time, and keep all data isolated behind JWT authentication and strict ownership authorization.

## Live Deployment & Repository Links

- **GitHub Repository:** https://github.com/shrabony01/pro-tasker
- **Live Frontend (Render Static Site):** https://pro-tasker-frontend-ol1g.onrender.com
- **Live Backend API (Render Web Service):** https://pro-tasker-api-7ly9.onrender.com

## Key Features

- **Secure User Authentication:** User registration and login using `bcrypt` password hashing (via a Mongoose `pre('save')` hook) and JSON Web Tokens (JWT) with persistent browser sessions.
- **Protected Client & Server Routes:** React `ProtectedRoute` guards restrict unauthenticated access to `/dashboard` and `/projects/:id`, while Express `protect` middleware validates Bearer tokens on all private API routes.
- **Strict Ownership Authorization:** Every project and task endpoint verifies that the authenticated `req.user._id` owns the requested project or parent project before reading, updating, or deleting data.
- **Full Project & Task CRUD:** Create, view, update, and delete projects and nested tasks, including cascading deletion of child tasks when a parent project is removed.
- **Task Filtering & Progress Tracking:** Filter tasks by `All`, `To Do`, `In Progress`, or `Done`, monitor completion progress (`X of Y tasks completed`), and confirm destructive delete actions.
- **Responsive Design:** Clean, mobile-friendly layout built with CSS Grid, Flexbox, and responsive breakpoints for desktop, tablet, and mobile screens.

---

## Tech Stack

- **Frontend:** React, React Router DOM, Context API, Vite, CSS3
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB Atlas
- **Deployment:** Render (Web Service for Express API + Static Site for React SPA)

---

## Project Structure

```text
pro-tasker/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB Atlas connection setup
│   ├── controllers/
│   │   ├── projectController.js  # Project CRUD & ownership verification
│   │   ├── taskController.js     # Nested task CRUD & parent project ownership checks
│   │   └── userController.js     # User registration, login, and profile retrieval
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT Bearer token verification middleware
│   ├── models/
│   │   ├── Project.js            # Project schema with User reference
│   │   ├── Task.js               # Task schema with Project & User references
│   │   └── User.js               # User schema with bcrypt pre-save hashing hook
│   ├── routes/
│   │   ├── projectRoutes.js      # /api/projects routes & nested task router mount
│   │   ├── taskRoutes.js         # /api/projects/:projectId/tasks (mergeParams: true)
│   │   └── userRoutes.js         # /api/users authentication routes
│   ├── .env.example              # Sample backend environment variables
│   ├── index.js                  # Express app entry point & CORS configuration
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── _redirects            # SPA fallback routing rule for Render Static Site
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Conditional navigation bar
│   │   │   ├── ProjectCard.jsx   # Reusable project summary card
│   │   │   ├── ProtectedRoute.jsx# Route guard for authenticated views
│   │   │   └── TaskItem.jsx      # Reusable task row with inline edit & status selector
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global authentication state & token persistence
│   │   ├── hooks/
│   │   │   └── useAuth.js        # Custom hook consuming AuthContext
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx     # User project workspace list & creation form
│   │   │   ├── Login.jsx         # Login view
│   │   │   ├── ProjectDetails.jsx# Single project view, task CRUD, filters & progress
│   │   │   └── Register.jsx      # Account registration view
│   │   ├── services/
│   │   │   └── api.js            # Centralized fetch wrapper with Bearer token headers
│   │   ├── App.jsx               # Client-side route definitions
│   │   ├── index.css             # Global styles & responsive layout rules
│   │   └── main.jsx              # React root entry point
│   ├── .env.example              # Sample frontend environment variables
│   └── package.json
└── README.md
```


## Local Setup & Installation
Node.js (v18 or higher)
npm
A MongoDB Atlas cluster URI

## Clone the Repository
git clone :- [https://github.com/shrabony01/pro-tasker.git]

## API Endpoints

### Authentication & Users (`/api/users`)
* **POST** `/api/users/register` — Public: Register a new user account and return a JWT
* **POST** `/api/users/login` — Public: Authenticate user credentials and return a JWT
* **GET** `/api/users/me` — Protected: Get the currently logged-in user's profile

### Projects (`/api/projects`)
* **GET** `/api/projects` — Protected: Get all projects owned by the logged-in user
* **POST** `/api/projects` — Protected: Create a new project
* **GET** `/api/projects/:id` — Protected: Get a single project by ID (owner only)
* **PUT** `/api/projects/:id` — Protected: Update a project's name or description (owner only)
* **DELETE** `/api/projects/:id` — Protected: Delete a project and its tasks (owner only)

### Tasks (`/api/projects/:projectId/tasks`)
* **GET** `/api/projects/:projectId/tasks` — Protected: Get all tasks in a project (owner only)
* **POST** `/api/projects/:projectId/tasks` — Protected: Create a new task inside a project (owner only)
* **PUT** `/api/projects/:projectId/tasks/:taskId` — Protected: Update a task's title, description, or status (owner only)
* **DELETE** `/api/projects/:projectId/tasks/:taskId` — Protected: Delete a task from a project (owner only)