# Uniator Frontend

Web client for Uniator, a campus management platform for students, teachers and administrators.

[Live app](https://frontend-uniator.vercel.app) · [Backend repository](https://github.com/Kuldeep8410/Uniator-backend)

## Features

- Separate areas for students, teachers and administrators
- Class creation and attendance tracking
- QR code generation and scanning for campus entry and exit
- Community space with posts, images and comments
- OTP verification and Google login

## Tech stack

- **Core:** React, Vite, React Router
- **State:** Redux Toolkit
- **UI:** Tailwind CSS, daisyUI, Framer Motion, Recharts
- **QR:** html5-qrcode, react-qr-code

## Run locally

```bash
git clone https://github.com/Kuldeep8410/Frontend-Uniator.git
cd Frontend-Uniator
npm install
npm run dev
```

The app calls the hosted backend, and its address is set directly in the source files. To use a local backend, change those addresses and allow your frontend's address in the backend's CORS settings.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
