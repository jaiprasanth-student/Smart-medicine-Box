# MediMate — Smart Medicine Reminder

MediMate is a full-stack medicine schedule and dose-tracking application. It includes a responsive React web client, a Node.js/Express REST API, a SQLite database, account authentication, and Capacitor configuration for Android packaging.

> **Health and safety notice:** MediMate is an organizational tool. It does not diagnose, prescribe, recommend medication changes, verify ingestion, or replace instructions from a doctor or pharmacist. Users must enter schedules from an authorized prescription or healthcare professional's instructions.

## Main features

- Account registration and sign-in with hashed passwords and signed bearer tokens.
- Personal medicine cabinet with create, read, update, and soft-delete operations.
- Medicine name, dosage, form, instructions, available stock, refill threshold, and units per dose.
- Multiple daily reminder times and selected weekdays for each medicine.
- Daily dose generation and status recording: pending, taken, missed, or skipped (the interface exposes taken and missed actions).
- Automatic stock deduction when a pending dose is marked taken; the API prevents a deduction when recorded stock is insufficient.
- Low-stock warnings based on each medicine's configured threshold.
- Seven-day dose activity summary.
- Responsive dashboard, search, settings, notification permissions, and mobile-friendly navigation.
- Android local-notification scheduling for the next 14 days through Capacitor Local Notifications.
- Web-app manifest and a small service worker cache for the application shell.

## Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 18, Vite | User interface and client-side state |
| Styling | CSS | Responsive medical-app interface |
| Icons | lucide-react | Interface icons |
| Backend | Node.js, Express | REST API and business rules |
| Database | SQLite via better-sqlite3 | Persistent local relational storage |
| Validation | Zod | Request validation |
| Authentication | bcryptjs, jsonwebtoken | Password hashing and signed sessions |
| Security middleware | Helmet, CORS, express-rate-limit | Security headers, origin policy, auth rate limiting |
| Android | Capacitor 6, Local Notifications | Native Android wrapper and local alerts |

## Project structure

```text
medimate-fullstack/
├── client/
│   ├── public/
│   │   ├── icon.svg
│   │   ├── manifest.webmanifest
│   │   └── sw.js
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   ├── notifications.js
│   │   └── styles.css
│   ├── capacitor.config.json
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── db.js
│   │   ├── schedule.js
│   │   ├── server.js
│   │   └── validation.js
│   ├── tests/
│   │   └── schedule.test.js
│   └── package.json
├── docs/
│   ├── API_REFERENCE.md
│   ├── ARCHITECTURE.md
│   ├── GITHUB_SETUP.md
│   └── PROJECT_REPORT.md
├── .env.example
├── .gitignore
├── .gitattributes
└── package.json
```

## Requirements

- Node.js 20 LTS or newer (Node.js 22 is suitable).
- npm 10 or newer.
- Internet connection for the initial dependency installation.
- For Android: Android Studio, a compatible Android SDK, Java/Gradle tools required by Android Studio, and a physical device or emulator.

`better-sqlite3` is a native Node.js dependency. On common desktop platforms it installs a prebuilt binary; on some environments a C/C++ build toolchain may be required.

## Run locally

Open a terminal in the project root.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the backend

Copy the sample environment file into the server folder.

macOS/Linux:

```bash
cp .env.example server/.env
```

Windows PowerShell:

```powershell
Copy-Item .env.example server/.env
```

Open `server/.env` and replace `JWT_SECRET` with a long random value (at least 32 characters). Example variable names:

```dotenv
PORT=4000
NODE_ENV=development
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_ORIGIN=http://localhost:5173
DATABASE_PATH=./data/medimate.sqlite
```

Do not commit `server/.env` or a production secret to GitHub. The SQLite database is created automatically at `server/data/medimate.sqlite` when the API starts.

### 3. Start both applications

```bash
npm run dev
```

Open **http://localhost:5173** in your browser. The API runs at **http://localhost:4000**. The Vite development server proxies `/api` calls to the API.

Health check:

```text
http://localhost:4000/api/health
```

### 4. Create an account

Use the registration link on the sign-in screen. Add medicines and schedules after signing in. Data is saved in the SQLite database on the backend machine.

## Production build

Build the frontend:

```bash
npm run build
```

Start the backend:

```bash
npm start
```

The Express server serves `client/dist` when it exists. For a same-origin deployment, the frontend can use the default `/api` base path. Use HTTPS in production and set a strong `JWT_SECRET` and exact allowed browser origins in `CLIENT_ORIGIN`.

## Android build

The repository contains Capacitor configuration and the Local Notifications plugin. Android Studio and the Android SDK are required to generate, compile, sign, and test an APK/AAB.

For an Android app that communicates with a hosted backend, first build the frontend with the hosted API URL:

macOS/Linux:

```bash
VITE_API_URL=https://YOUR-API-HOST/api npm run build --workspace=client
```

Windows PowerShell:

```powershell
$env:VITE_API_URL="https://YOUR-API-HOST/api"
npm run build --workspace=client
```

Then add and sync the Android project:

```bash
npm run android:add
npm run android:sync
npm run android:open
```

In Android Studio, select an emulator or connected device and run the app. Review notification permission prompts and test the scheduled times on the target Android versions. Android 13+ requires notification permission. For exact scheduled alarms on Android 12+, Capacitor's Local Notifications guidance also calls out the `SCHEDULE_EXACT_ALARM` manifest permission; after generating `client/android`, add `<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />` inside the manifest element of `client/android/app/src/main/AndroidManifest.xml` and verify the system's exact-alarm setting on the test device. The generated `client/android` folder is ignored by Git because Capacitor can regenerate it from the configuration; commit it only if your course or team specifically requires the native project to be versioned.

**Important:** A phone cannot normally reach a development API at `localhost:4000` on your laptop. Use a hosted HTTPS API, or configure a reachable LAN address and network security settings for development.

## Notifications: current behavior

- **Android:** When permission is granted, the client schedules upcoming local reminders for the next 14 days. The list is refreshed when the app loads or medicine data is refreshed. The exact reliability of delivery can vary with Android version, battery optimization, notification permissions, and device settings; verify on actual devices.
- **Web:** Browser notification checks run while the app tab is open. They are not a guaranteed background reminder when the browser is closed.
- **Not implemented:** Web Push delivery from a server while the browser is closed, Firebase Cloud Messaging, delivery receipts, and caregiver push notifications.

## API overview

All private endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current account |
| GET | `/api/medicines` | List active medicines and schedules |
| POST | `/api/medicines` | Create medicine |
| PUT | `/api/medicines/:id` | Update medicine and active schedules |
| DELETE | `/api/medicines/:id` | Soft-delete medicine |
| GET | `/api/doses?date=YYYY-MM-DD` | List dose events for a date |
| PATCH | `/api/doses/:id/status` | Record a dose status |
| GET | `/api/dashboard?date=YYYY-MM-DD` | Daily stats, low stock, dose list, seven-day summary |

Full request and response examples are in [docs/API_REFERENCE.md](docs/API_REFERENCE.md). Database design and application flow are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Run tests

```bash
npm test
```

The included Node test cases cover weekday selection and schedule date boundaries. They are a small unit-test suite, not a complete security, integration, device, or clinical validation suite.

## GitHub: clone and contribute

```bash
git clone https://github.com/jaiprasanth-student/Smart-medicine-Box.git
cd Smart-medicine-Box
npm install
```

Review `git status` before committing. Never add `.env`, database files, access tokens, passwords, or real patient information. See [docs/GITHUB_SETUP.md](docs/GITHUB_SETUP.md) for publishing and branch instructions.

## Data, privacy, and limitations

- This version stores account and medicine data in a SQLite database controlled by the server operator. The application uses bcrypt password hashing and JWT bearer tokens, but it has not undergone an independent security audit.
- Browser tokens are stored in localStorage. This is convenient for a student project but is more exposed to browser-based script injection than a carefully configured HttpOnly-cookie design. Production deployment should add a security review, stronger session management, backups, monitoring, and a privacy policy appropriate to the deployment jurisdiction.
- There is no password-reset/email verification flow, multi-factor authentication, caregiver account/linking, shared family dashboard, cloud backup UI, or administrator portal.
- There is no clinical interaction checker, dose recommendation engine, prescription OCR, or proof that a dose was swallowed.
- Stock decreases by the configured `unitsPerDose` only when a pending dose is marked taken. Correct stock units must be entered and maintained by the user.
- Dose rows are created when a date is viewed. Historical records represent app activity, not proof of medication ingestion.
- The included test suite is limited. Run the app locally, verify all workflows, review server logs, and test Android notifications on target devices before presenting it as a completed deployment.

## License

No license has been selected. Add a LICENSE file before publishing the repository if you want to grant others explicit reuse rights. Without a license, default copyright restrictions apply.

## Project report

The college project report is available as Markdown at [docs/PROJECT_REPORT.md](docs/PROJECT_REPORT.md). See [docs/GITHUB_SETUP.md](docs/GITHUB_SETUP.md) for repository maintenance notes.
