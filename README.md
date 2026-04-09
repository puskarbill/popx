# PopX App

A responsive mobile-first React app built with Vite. Centered phone-frame UI on desktop, full-screen on mobile.

## Live Demo
> Deploy to Vercel — see setup below.

---

## File Structure

```
popx-app/
│
├── public/
│   └── favicon.svg              # Browser tab icon
│
├── src/
│   ├── main.jsx                 # App entry point — mounts React root
│   ├── App.jsx                  # Router setup + UserProvider wrapper
│   │
│   ├── context/
│   │   └── UserContext.jsx      # Global user state (name + email)
│   │                              shared between Register and Account
│   │
│   ├── components/
│   │   ├── Button.jsx           # Reusable button — variants: primary / secondary / gray
│   │   ├── InputField.jsx       # Floating-label input — label always on top border
│   │   └── RadioGroup.jsx       # Yes / No agency radio buttons
│   │
│   ├── pages/
│   │   ├── Landing.jsx          # / → Welcome screen with two CTAs
│   │   ├── Login.jsx            # /login → Email + password sign-in
│   │   ├── Register.jsx         # /register → Full registration form
│   │   └── Account.jsx          # /account → Profile settings, dynamic avatar
│   │
│   └── styles/
│       └── global.css           # All styles — reset, frame, inputs, pages
│
├── index.html                   # Vite HTML entry
├── vite.config.js               # Vite + React plugin config
├── vercel.json                  # SPA rewrite rule for Vercel routing
├── package.json
└── .gitignore
```

---

## Pages & Navigation

```
Landing (/)
  ├── Create Account  →  Register (/register)  →  Account (/account)
  └── Already Registered? Login  →  Login (/login)  →  Account (/account)
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the GitHub repo
4. Framework preset: **Vite** (auto-detected)
5. Click **Deploy**

The `vercel.json` handles SPA routing so all routes work after deploy.

---

## Customise Profile Picture (Account Page)

To use a static image instead of the placeholder avatar:

```js
// src/pages/Account.jsx  — top of file
import myAvatar from '../assets/avatar.jpg';   // 1. add your image to src/assets/
const DEFAULT_AVATAR = myAvatar;               // 2. replace this line
```

Users can also upload their own photo at runtime by clicking the camera badge.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI |
| React Router 7 | Client-side routing |
| Vite 8 | Build tool |
| CSS (vanilla) | All styling — no CSS framework |
