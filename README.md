# Presto

A lightweight, slides.com-style presentation builder, create slide decks in the browser with text, images, embedded video, and syntax-highlighted code blocks. Built as a pair project for UNSW COMP6080 (ReactJS assessment): we built the entire React frontend against a course-provided lightweight Express backend.

## Demo
![Presto demo](docs/demo.gif)

## Features

- **Auth**: register, login, and logout with error handling; forms submit on Enter
- **Dashboard**: presentation cards with name, description, thumbnail, and slide count; create new presentations via modal
- **Slide editor**: add, delete, and navigate slides (arrow buttons or keyboard), with slide numbers and URL-synced navigation that survives refresh
- **Slide elements**: four block types, each configurable through its own modal:
  - Text boxes (size, font size, colour)
  - Images (URL or local file via base64, alt text)
  - Embedded YouTube videos (with optional autoplay)
  - Code blocks with automatic language detection and syntax highlighting (C, Python, JavaScript)
- **Element editing**: double-click to edit properties, right-click to delete, layering by creation order
- **Presentation management**: rename, re-thumbnail, and delete presentations (with confirmation)
- **Preview mode**: full-screen presentation view in a separate tab
- **Accessibility**: full keyboard navigation (Tab/Shift+Tab, Enter to submit, Esc to close modals, arrow keys for slides); see `A11Y.md` and `UIUX.md` for the design write-ups

## Tech stack

- **Frontend**: React 18, Vite, React Router, Material UI, Tailwind CSS, react-rnd, react-syntax-highlighter, Axios
- **Backend** (course-provided): Express, JWT auth, JSON file storage, Swagger docs
- **Testing/tooling**: Vitest, Testing Library, Cypress, ESLint
- **Deployment**: Vercel (frontend + serverless backend with Vercel KV)

## Running locally

Backend (port 5005):

```bash
cd backend
npm install
npm start
```

Frontend (in a second terminal):

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`) and register an account. The backend persists to a local `database.json` — reset it with `npm run reset` from the `backend` folder.

Lint and tests run from the `frontend` folder: `npm run lint`, `npm run test`.

## Project structure

```
frontend/src/
  page/         LandingPage, Login, Register, Dashboard, Presentation
  component/    slide renderer, element modals (text/image/video/code),
                presentation cards, sidebar, auth components
backend/        course-provided Express API (JWT auth, Swagger at /docs)
```

## Credits

Frontend built in a pair for COMP6080 24T3. The Express backend scaffold was provided by the course.
