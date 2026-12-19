# GitHub setup

Clone this repository:

```bash
git clone https://github.com/jaiprasanth-student/Smart-medicine-Box.git
cd Smart-medicine-Box
npm install
```

Use a feature branch for changes. Review `git status` before committing. Do not commit `.env`, database files, credentials, access tokens, or actual patient information.

The GitHub Actions workflow installs dependencies, runs the backend unit tests, and builds the frontend on pushes and pull requests to main.
