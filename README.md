# Smart Medicine Box — MediMate

A full-stack medicine reminder and dose-tracking application with a responsive React web interface, Node.js/Express REST API, SQLite persistence, account authentication, and Capacitor configuration for Android packaging.

> **Health and safety:** This is an educational organizational tool. It does not diagnose, prescribe, recommend dose changes, verify that medication was swallowed, or replace advice from a doctor or pharmacist. Enter schedules only from an authorized prescription or healthcare professional's instructions.

## Download the complete project

The complete source archive is prepared as a separate download in the project handoff. To add that binary ZIP to this repository, place `Smart_Medicine_Box_Full_Project.zip` in the repository root and run:

```bash
git add Smart_Medicine_Box_Full_Project.zip
git commit -m "Add complete project source archive"
git push
```

The ZIP package includes the React frontend, Express backend, SQLite modules, Android configuration, API and architecture documentation, GitHub setup guide, and a Markdown project report.

## Features

- User registration and login using hashed passwords and signed JWT sessions.
- Medicine cabinet: add, edit, search, and soft-delete medicine records.
- Dose, medicine form, instructions, stock quantity, refill threshold, and units per dose.
- Multiple daily reminder times and selected weekdays.
- Dose tracking: pending, taken, missed, and skipped states (the current interface exposes taken and missed actions).
- Automatic stock deduction when a pending dose is marked taken.
- Low-stock warnings and seven-day activity summary.
- Responsive web dashboard for desktop and mobile screens.
- Capacitor configuration and Android local-notification scheduling.
- SQLite database for persistent server-side storage.
- API reference, architecture notes, GitHub guide, and editable college project report.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, CSS, lucide-react |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Authentication | bcryptjs, JSON Web Tokens |
| Validation | Zod |
| Security middleware | Helmet, CORS, express-rate-limit |
| Android | Capacitor 6, Local Notifications |

## Quick start

Requirements: Node.js 20 LTS or newer and npm 10 or newer.

1. Download and extract `MediMate_GitHub_Ready.zip`.
2. Open the extracted project folder in VS Code or a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `server/.env` and set a strong `JWT_SECRET` (at least 32 characters). Keep `server/.env` private and never commit it.
5. Start the frontend and backend:

   ```bash
   npm run dev
   ```

6. Open http://localhost:5173. The API runs at http://localhost:4000; check http://localhost:4000/api/health.

## Android

The ZIP contains Capacitor configuration and the Local Notifications plugin. Android Studio and the Android SDK are required to generate, build, sign, and test an APK/AAB. See the detailed Android notes in the ZIP's `README.md`.

## Testing and project status

The source bundle includes a small unit-test suite for schedule rules. It is not a complete integration, security, clinical, or Android-device test suite. Full dependency installation and frontend/backend runtime validation have not been completed in the creation environment. Run tests and verify all workflows locally before presenting the application as production-ready. Android notification delivery must be checked on target devices and OS versions.

## Privacy and limitations

- Account and medicine data are stored in the SQLite database controlled by the backend host.
- There is no cloud synchronization, caregiver account linking, password reset, email verification, or multi-factor authentication in this prototype.
- Web notification checks run while the app tab is open; reliable closed-browser web push is not implemented.
- Android local notifications depend on permissions, battery settings, OS behavior, and device testing.
- No independent security audit or clinical validation has been performed.

## Repository layout

The downloadable ZIP contains:

- `client/` — React web frontend, styles, PWA files, notification integration, and Capacitor configuration.
- `server/` — Express API, authentication, validation, SQLite schema and operations, and schedule rules.
- `docs/` — API reference, architecture, GitHub setup, and editable project report.
- `.github/workflows/` — GitHub Actions CI workflow.
- `.env.example`, `.gitignore`, and npm workspace configuration.

## Clone this repository

```bash
git clone https://github.com/jaiprasanth-student/Smart-medicine-Box.git
cd Smart-medicine-Box
```

For build instructions and the complete source tree, download and extract the ZIP in this repository.

---

Student software project: **Smart Medicine Box / MediMate**.
