# Login App

A full-stack web application for user authentication and profile management.

## Features

- User registration and login
- Google OAuth authentication
- User profile management
- Secure authentication with JWT
- Responsive UI with TailwindCSS

## Code Overview

### Backend
The backend is built with Node.js and Express.js. It handles user authentication, including signup, signin, Google OAuth, and signout. User data is stored in MongoDB using Mongoose. JWT tokens are used for session management, and passwords are hashed with bcryptjs.

Key files:
- `index.js`: Main server file, sets up Express app, connects to MongoDB, and defines routes.
- `controllers/authntiController.js`: Handles authentication logic.
- `controllers/UserControllers.js`: Manages user profile operations.
- `models/User.js`: Mongoose schema for users.
- `routes/`: Define API endpoints.
- `utils/`: Error handling and user verification utilities.

### Frontend
The frontend is a React application built with Vite. It uses Redux Toolkit for state management and Firebase for Google OAuth integration. The UI is styled with TailwindCSS and includes routing with React Router.

Key components:
- `App.jsx`: Main app component with routing.
- `pages/`: SignIn, SignUp, Profile, Home, About pages.
- `components/`: Header, OAuth, PrivateRoute components.
- `redux/`: State management with user slice.
- `firebase.js`: Firebase configuration for OAuth.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React
- Vite
- Redux Toolkit for state management
- Firebase for Google OAuth
- TailwindCSS for styling
- React Router for navigation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Firebase project for OAuth

## Installation

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd Login
   ```

2. Set up the backend:
   ```
   cd backend
   npm install
   ```
   Create a `.env` file in the backend directory with:
   ```
   MONGO=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   ```

3. Set up the frontend:
   ```
   cd ../frontend
   npm install
   ```
   Create a `.env` file in the frontend directory with:
   ```
   VITE_FIREBASE_API_KEY=<your-firebase-api-key>
   ```

4. Set up Firebase:
   - Create a Firebase project
   - Enable Google authentication
   - Get your API key and update the firebase.js file or .env

## Running the Application

1. Start the backend server:
   ```
   cd backend
   npm start
   ```
   The server will run on http://localhost:3000

2. Start the frontend:
   ```
   cd frontend
   npm run dev
   ```
   The app will be available at http://localhost:5173 (default Vite port)

## API Endpoints

- POST /api/auth/signup - User registration
- POST /api/auth/signin - User login
- POST /api/auth/google - Google OAuth
- GET /api/auth/signout - User logout
- GET /api/user/:id - Get user profile
- PUT /api/user/:id - Update user profile

## Contributing

Feel free to contribute by opening issues or pull requests.

## License

This project is licensed under the ISC License.