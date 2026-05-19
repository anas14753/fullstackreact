# TaskFlow - Collaborative Task Manager

A complete production-ready Full-Stack React Capstone Project using React 18, Vite, and Tailwind CSS.

## Features
- **Authentication**: Complete login flow with protected routes and persistent sessions.
- **Dashboard**: High-level overview of projects and task statistics.
- **Boards System**: Multiple project boards containing lists of tasks.
- **Task Management**: Drag and drop tasks across columns (`@dnd-kit`), edit tasks, add priorities.
- **Responsive & Modern Design**: Polished UI with Tailwind CSS, dark mode support, and smooth micro-animations.

## Technology Stack
- React 18, React Router v6
- Context API + useReducer for complex state
- Vite for fast bundling
- Tailwind CSS + clsx + tailwind-merge for styling
- Firebase (mocked auth/db config provided)
- Vitest + React Testing Library for testing

## Installation & Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run tests:
   ```bash
   npm run test
   ```

## Production Deployment
To build for production:
```bash
npm run build
```
This generates a highly optimized static bundle in the `dist/` directory, which can be deployed to Vercel, Netlify, or Firebase Hosting.
