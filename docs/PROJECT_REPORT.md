# Smart Medicine Box (MediMate) — Project Report

## Abstract

MediMate is a medicine schedule and dose-recording application intended to help users organize medicine information and keep track of planned doses. The project demonstrates a responsive web interface, REST API, authentication, relational persistence, stock tracking, and a proposed Android packaging path.

## Problem statement

People managing several medicines may find it difficult to keep schedules and stock information organized. A simple digital organizer can present schedules and let a user record their own dose status. It must not replace instructions from a doctor or pharmacist.

## Objectives

1. Provide account registration and sign-in.
2. Store medicine names, dosage labels, forms, instructions, and stock.
3. Support recurring reminder times and weekdays.
4. Show daily dose events and allow status recording.
5. Highlight medicines at or below a user-defined stock threshold.
6. Provide a responsive interface and an Android wrapper configuration.

## Technology used

React 18, Vite, CSS, Node.js, Express, SQLite, bcryptjs, JSON Web Tokens, Zod, Helmet, CORS, express-rate-limit, Capacitor 6, and Local Notifications.

## System modules

- Authentication and user sessions.
- Medicine cabinet CRUD operations.
- Weekly schedule management.
- Daily dose event generation and status tracking.
- Stock deduction and low-stock warnings.
- Dashboard and seven-day activity summary.
- Browser UI and Capacitor Android integration.

## Database design

The database contains four principal tables: users, medicines, schedules, and dose_logs. Each medicine belongs to a user. A schedule belongs to a medicine and user. A dose log references a scheduled medicine dose and stores its date, time, and current status. Unique schedule/date/time constraints prevent duplicate dose rows.

## Implementation approach

The client sends JSON requests to the API. The API validates data, authenticates private requests, and runs database operations. Passwords are stored as bcrypt hashes. Dose events are generated for active schedules on the requested date. Recording a pending dose as taken deducts the configured number of units from stock.

## Testing plan and status

A small Node.js unit-test suite is included for weekday selection and schedule date boundaries. The GitHub Actions workflow is configured to run backend tests and build the client. These checks should be reviewed in the repository's Actions tab after the first push. Full integration testing, security review, accessibility checks, and Android-device notification testing remain necessary. Do not represent these as completed until the checks have actually passed.

## Limitations

The prototype does not diagnose, prescribe, recommend dose changes, verify that medication was swallowed, or provide a clinical interaction checker. Web reminders are not guaranteed while the browser is closed. Android reminder delivery depends on OS/device permissions and settings. It has no password reset, MFA, caregiver accounts, or independent security audit.

## Conclusion

MediMate demonstrates how a modern web application can help organize medicine schedules, dose records, and stock information. Further integration testing, device testing, deployment hardening, and usability evaluation are recommended before real-world use.
