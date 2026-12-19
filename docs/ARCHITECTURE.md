# MediMate architecture

## Overview

MediMate is a student-project full-stack application. The React/Vite client communicates with an Express REST API. The server validates input, checks signed user sessions, applies medicine and dose rules, and stores records in SQLite.

## Components

- **Client:** React interface, API helper, responsive CSS, service-worker shell cache, and Capacitor local-notification integration.
- **API:** Express routes for authentication, medicine management, dose status and dashboard summaries.
- **Authentication:** bcrypt password hashes and seven-day signed JWT bearer tokens.
- **Database:** SQLite tables for users, medicines, schedules, and dose logs.
- **Android:** Capacitor 6 wrapper configuration and local-notification plugin.

## Data flow

1. The user registers or signs in.
2. The server hashes/checks the password and returns a signed token.
3. The client includes the token in private API requests.
4. Medicine creation stores its details and weekly schedules in one database transaction.
5. The dose endpoint generates pending dose rows for active schedules on a requested date.
6. A dose status update changes a pending record; when marked taken, stock is deducted by configured units per dose.
7. The dashboard aggregates daily status counts, stock alerts, and recent history.

## Data model

- `users`: user identity and password hash.
- `medicines`: medication label details and stock counters. Records are soft-deleted.
- `schedules`: time, weekdays, and effective date range for each medicine.
- `dose_logs`: generated dose events and user-recorded status; uniqueness prevents duplicate events for the same schedule/date/time.

## Security and limitations

The API uses Helmet, CORS configuration, rate limiting, input schemas, and password hashing. Browser token storage is localStorage in this prototype. No independent security audit has been completed. Add deployment-specific secrets, HTTPS, backups, security review, and privacy policies before deployment.

MediMate is an organizer only. It cannot verify ingestion, assess interactions, diagnose, or prescribe. Android reminder reliability must be tested on target devices and OS versions. Web reminder behavior depends on an open app tab; this project does not implement background Web Push.
