# Portfolio Project with Secure Authentication

## Overview
This project is a portfolio website with a secure authentication system that includes login, registration, and password reset functionality. The authentication system is built using Firebase Authentication and Firestore for user data storage.

## Features
- Secure user registration with email and password
- User login with email and password
- Password reset functionality
- User role management (student/staff)
- Secure database storage for user information
- Consistent blue color scheme across authentication pages
- Error handling for non-existent users and validation

## Setup Instructions

### Prerequisites
- Node.js and npm installed
- Firebase account

### Firebase Setup
1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Enable Email/Password authentication in the Firebase console:
   - Go to Authentication > Sign-in method
   - Enable Email/Password provider
3. Create a Firestore database:
   - Go to Firestore Database
   - Click "Create database"
   - Choose production or test mode
   - Select a location for your database

### Project Setup
1. Install Firebase:
   ```
   npm install firebase
   ```

2. Firebase configuration:
   - The Firebase configuration has been updated with the actual project values
   - The configuration is set up for the "attendance-website-d13b7" Firebase project

3. Run the development server:
   ```
   npm run dev
   ```

## User Authentication Flow
1. **Registration**:
   - Users can register with email, password, and username
   - User data is stored securely in Firebase Authentication and Firestore
   - Password strength validation ensures security
   - Duplicate email checking prevents multiple accounts with the same email

2. **Login**:
   - Users can log in with their email and password
   - Error handling for non-existent users and incorrect passwords
   - User session is maintained using localStorage and Firebase Authentication state

3. **Password Reset**:
   - Users can request a password reset email
   - Firebase sends a secure password reset link to the user's email

## Security Features
- Passwords are securely hashed and stored by Firebase Authentication
- Authentication state is synchronized between the app and Firebase
- Input validation to prevent common security issues
- Error handling to prevent information leakage

## Database Schema
The user data is stored in Firestore with the following structure:

```
users/
  - uid: string (Firebase Auth UID)
  - username: string
  - email: string
  - userType: string ('student' or 'staff')
  - createdAt: timestamp
```

## Admin Access
To access the admin portal, use the following credentials:
- Username: ADMIN
- Password: (set during registration)

## Technology Stack
- React with Vite for fast development
- Firebase Authentication for secure user management
- Firestore for database storage
- Tailwind CSS for styling
- React Router for navigation
