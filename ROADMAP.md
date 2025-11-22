# Project Roadmap

This roadmap outlines the planned evolution of Smart HMS from a frontend prototype to a fully integrated full-stack application.

## Phase 1: Frontend Polish & Optimization (Current)
- [x] Implement Role-Based Access Control (Admin/Doctor/Patient).
- [x] Create responsive Dashboards for all roles.
- [x] Implement Global Theme Manager (Dark Mode + Color Palettes).
- [x] Build reusable `DataTable` with search and pagination.
- [x] Create Public Website pages (Landing, About, Contact).

## Phase 2: Backend Integration (Next Steps)
To transition this project to production, a real backend is required.

- [ ] **API Development**:
    -   Set up a Node.js (Express) or Python (Django/FastAPI) server.
    -   Create RESTful endpoints matching `api/apiService.ts` signatures (`GET /patients`, `POST /appointments`).
- [ ] **Database Setup**:
    -   Implement PostgreSQL or MongoDB.
    -   Design schema for Users, Patients, Doctors, Appointments, and Reports.
- [ ] **Authentication**:
    -   Replace mock auth with JWT (JSON Web Tokens).
    -   Implement HttpOnly cookies for secure session management.
- [ ] **Client Integration**:
    -   Replace `apiService.ts` mock promises with `Axios` or `React Query` hooks.

## Phase 3: Advanced Features

- [ ] **Real-Time Communication**:
    -   Implement **Socket.io** for the Chat module.
    -   Real-time notifications for appointment updates and emergency alerts.
- [ ] **File Storage**:
    -   Integrate AWS S3 or Firebase Storage for uploading real medical reports (PDFs/Images) instead of mock URLs.
- [ ] **Payment Gateway**:
    -   Integrate Stripe or Razorpay for the Revenue/Payment module.
- [ ] **Email/SMS Notifications**:
    -   Send automated reminders for upcoming appointments via Twilio or SendGrid.

## Phase 4: Quality Assurance & DevOps

- [ ] **Testing**:
    -   Unit Testing with **Vitest**.
    -   End-to-End (E2E) testing with **Cypress** or **Playwright**.
- [ ] **CI/CD**:
    -   Set up GitHub Actions for automated building and linting.
- [ ] **Dockerization**:
    -   Create `Dockerfile` for containerized deployment.
