# Smart HMS - Hospital Management System

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/react-18.2.0-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.0-3178C6.svg)

**Smart HMS** is a production-quality, responsive, and modern frontend for a Hospital Management System. It features role-based access control (Admin, Doctor, Patient), interactive dashboards, data visualization, and a comprehensive theme management system.

## 🚀 Features

-   **Role-Based Access Control (RBAC)**:
    -   **Admin**: Full system oversight, manage doctors, patients, admins, and revenue analytics.
    -   **Doctor**: Manage appointments, patient clinical records, diagnosis, and lab reports.
    -   **Patient**: Book/reschedule appointments, view medical history, lab reports, and chat with doctors.
-   **Modern UI/UX**:
    -   Glassmorphism-inspired design with **Tailwind CSS**.
    -   Fully responsive layout (Mobile, Tablet, Desktop).
    -   **Dark/Light Mode** support with persistent preferences.
    -   **Dynamic Color Themes**: Switch brand colors (Teal, Blue, Violet, Rose, Amber) instantly.
    -   Smooth animations powered by **Framer Motion**.
-   **Data Visualization**: Interactive charts (Line, Bar, Pie) using **Recharts**.
-   **Mock API Layer**: Simulates backend latency and CRUD operations for a realistic development experience.
-   **Public Website**: Integrated Landing, Features, About, and Contact pages.

## 🛠 Tech Stack

-   **Core**: [React](https://reactjs.org/) (v18), [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **State Management**: [Zustand](https://github.com/pmndrs/zustand) (with persistence)
-   **Routing**: [React Router v6](https://reactrouter.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

## 📦 Installation & Setup

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/smart-hms.git
    cd smart-hms
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── api/            # Centralized Mock API service simulating backend calls
├── components/
│   ├── layout/     # Layout wrappers (Sidebar, Topbar, PublicLayout)
│   ├── tables/     # Reusable DataTable component with search/sort/pagination
│   ├── ui/         # Atomic UI components (Card, BackButton)
│   └── ThemeController.tsx # Logic for injecting dynamic CSS variables
├── mockData/       # Static data files (patients, doctors, appointments, reports)
├── pages/          # Page components (Dashboard, Login, Landing, etc.)
├── stores/         # Global state management (Auth, Theme) via Zustand
├── types.ts        # TypeScript interfaces
├── App.tsx         # Main application router and auth guard logic
└── index.css       # Global styles and Tailwind directives
```

## 🔐 Mock Credentials

To test the different roles, use the following credentials (password is generic for demo purposes, e.g., `password`):

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `password` |
| **Doctor** | `dr.alex@example.com` | `password` |
| **Patient** | `patient.jane@example.com`| `password` |

*Note: You can also register a new Patient account via the Registration page.*

## 🎨 Theme System

The application uses a sophisticated theming engine located in `components/ThemeController.tsx`. It listens to the `themeStore` and injects CSS variables (e.g., `--primary-500`) into the `:root` element. This allows for:
1.  **Instant Color Switching**: Changing the brand color updates buttons, links, and accents globally without reloading.
2.  **Dark Mode**: Toggles the `.dark` class on the HTML tag, triggering Tailwind's `dark:` variants.

## 📄 License

This project is licensed under the MIT License.
