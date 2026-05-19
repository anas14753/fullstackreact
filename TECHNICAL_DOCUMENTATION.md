# Technical Documentation

## Architecture Overview
The application follows a standard React Feature-based architecture to maintain high cohesion and low coupling.

### Directory Structure
- `api/`: External service configurations (e.g., Firebase, Axios instances).
- `components/`: Reusable UI elements categorized into `common`, `layout`, `features`.
- `contexts/`: Global state providers leveraging `useReducer`.
- `hooks/`: Custom React hooks (e.g., `useAuth`, `useTasks`).
- `reducers/`: Pure functions handling state transitions (e.g., `authReducer`, `taskReducer`).
- `pages/`: Route-level components mapping to URLs. Lazy loaded for performance.
- `utils/`: Helper functions (e.g., `cn` for Tailwind class merging).

### State Management
Instead of Redux, this project uses the Context API combined with `useReducer` to manage global state securely and efficiently without prop drilling.
- **AuthContext**: Manages user authentication state, session persistence via `localStorage`, and handles login/logout API interactions.
- **TaskContext**: Manages the boards, columns, and tasks. Handles the complex logic of drag-and-drop state modifications using `taskReducer`.

### Routing & Security
- Handled by React Router v6.
- `ProtectedRoute` component ensures unauthenticated users are redirected to the Login page.
- Lazy Loading (`React.lazy` and `Suspense`) is used on route level to reduce initial bundle size.

### UI & Styling
- Fully customized Tailwind CSS setup with custom color palettes (`primary`, `surface`).
- Dark mode is supported out of the box (`class` strategy).
- Accessible forms with ARIA labels and semantic HTML5.
