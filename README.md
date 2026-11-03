# Library Duty Assignment System (front end)

Web front end for assigning and tracking library duty tasks at UTM, with separate roles for students, teachers and IT staff.

**Stack:** React 19, TypeScript, Vite, React Router, React Hook Form + Zod, Axios, Vitest

## Features

- Login and registration with role selection (student / teacher / IT staff) and form validation
- Token-based auth handled in an Axios client: the token is attached to every request, and a 401 clears the session
- Profile and password update calls
- Home dashboard: duty tasks, recent task completions, "Rate Student Performance" and "View Task Schedule" menus

The back-end API (`http://localhost:5000/api`) is not part of this repository, and the home dashboard currently shows sample data.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build
npm test         # Vitest
```
