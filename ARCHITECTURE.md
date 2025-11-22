# System Architecture

This document outlines the technical design and architectural decisions behind the **Smart HMS** frontend application.

## 1. State Management (Zustand)

We utilize **Zustand** for global state management due to its minimal boilerplate and small bundle size.

*   **`authStore`**: Manages authentication state.
    *   Stores `User` object (id, name, role, avatar).
    *   Tracks `isAuthenticated` boolean.
    *   Persists to `localStorage` to keep users logged in across reloads.
*   **`themeStore`**: Manages UI preferences.
    *   Stores `isDark` (boolean) for Dark Mode.
    *   Stores `themeColor` (string) for the selected brand palette (e.g., 'teal', 'blue').
    *   Persists to `localStorage`.

## 2. Routing & Layouts

The application uses **React Router v6** with a split layout strategy:

### A. Public Layout (`PublicLayout.tsx`)
*   Wraps public-facing pages (`/`, `/features`, `/about`, `/contact`).
*   Includes a standard top `Navbar` and bottom `Footer`.
*   Does not require authentication.

### B. Protected Layout (`Layout.tsx`)
*   Wraps dashboard pages (`/dashboard/*`, `/patients`, `/appointments`, etc.).
*   Includes the `Sidebar` (navigation) and `Topbar` (header).
*   Protected by a `ProtectedRoute` wrapper in `App.tsx` that checks `authStore`. If unauthenticated, redirects to `/login`.

### C. Role-Based Routing
*   The `ProtectedRoute` component accepts a `roles` prop.
*   Example: The `/doctors` route is wrapped with `roles={['Admin']}`, preventing Patients from accessing it even if they know the URL.

## 3. Mock API Layer (`api/apiService.ts`)

To decouple the frontend from a specific backend implementation, all data fetching logic is centralized in `src/api/apiService.ts`.

*   **Design**: Functions return standard JavaScript `Promises`.
*   **Latency Simulation**: A `setTimeout` with random delay (200-600ms) simulates network requests.
*   **Data Persistence**: Data is stored in in-memory arrays initialized from `src/mockData/`.
    *   *Note: Refreshing the browser resets data to the initial mock state.*
*   **Migration**: To connect a real backend, replace the body of these functions with `axios.get()` or `axios.post()` calls. The component layer remains untouched.

## 4. Theming Engine

The theming system is built on top of Tailwind CSS and CSS Variables.

1.  **`tailwind.config.js`**: Configured to use RGB CSS variables for colors:
    ```js
    colors: {
      primary: {
        500: 'rgb(var(--primary-500) / <alpha-value>)',
        // ...
      }
    }
    ```
2.  **`ThemeController.tsx`**: A headless component rendered at the root.
    *   Subscribes to `themeStore`.
    *   On change, it calculates the RGB values for the selected color palette.
    *   Updates the `style` attribute of `document.documentElement` to set the new variable values.
    *   Toggles the `dark` class on the HTML element.

## 5. Component Design

*   **Atomic UI Components**: Reusable low-level components located in `components/ui/` (e.g., `Card`, `BackButton`).
*   **Smart Components**: Feature-specific components like `DataTable` handle their own sorting, filtering, and pagination logic to reduce complexity in parent pages.
*   **Page Components**: Located in `pages/`, these act as "Smart Containers" that fetch data from `apiService` and pass it down to UI components.

## 6. Directory Structure Rationale

*   `mockData/`: Separates static JSON-like data from logic.
*   `api/`: Acts as an abstraction layer / adapter for data access.
*   `stores/`: centralized state definitions.
*   `types.ts`: Shared TypeScript interfaces to ensure type safety across the app.
