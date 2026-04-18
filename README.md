# 🎯 PopX — React JS Intern Assignment

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-6.11.2-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Modular-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

**A pixel-perfect, mobile-first React JS application**
built from an Adobe XD design prototype.

🔗 **Live Demo → [https://sage-valkyrie-4ce4c3.netlify.app](https://sage-valkyrie-4ce4c3.netlify.app)**

</div>

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Live Demo](#live-demo)
- [Screens & Features](#screens--features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Routing](#routing)
- [Deployment](#deployment)
- [Design Reference](#design-reference)
- [Author](#author)


## 🔗 Live Demo

| Platform | Link |
|----------|------|
| 🌐 Netlify (Live) | [https://sage-valkyrie-4ce4c3.netlify.app](https://sage-valkyrie-4ce4c3.netlify.app) |
| 📁 GitHub Repo | [https://github.com/Lahari-410/popx-app](https://github.com/Lahari-410/popx-app) |
| 🎨 Adobe XD Design | [View Design](https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd) |

---

## 📱 Screens & Features

### 1. 🏠 Landing Screen (`/`)
- Welcome message: **"Welcome to PopX"**
- Two call-to-action buttons:
  - **Create Account** → navigates to Signup screen
  - **Already Registered? Login** → navigates to Login screen
- Content positioned at the bottom of the screen as per design

### 2. 🔐 Login Screen (`/login`)
- Title: **"Signin to your PopX account"**
- Two input fields with floating purple labels:
  - Email Address
  - Password
- **Smart Login button** — stays grey/disabled when fields are empty, turns purple when both fields are filled
- Link to navigate to Signup screen

### 3. 📝 Signup Screen (`/signup`)
- Title: **"Create your PopX account"**
- Five input fields (required fields highlighted in purple):
  - Full Name *(required)*
  - Phone Number *(required)*
  - Email Address *(required)*
  - Password *(required)*
  - Company Name *(optional)*
- **Agency radio button** — Yes / No toggle
- Create Account button → navigates to Profile screen
- Link to navigate to Login screen

### 4. 👤 Profile Screen (`/profile`)
- Title: **"Account Settings"**
- User profile card containing:
  - Circular avatar with edit button (purple pencil icon)
  - User name and email
  - Bio / description text
- Back to Home button

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [React JS](https://reactjs.org/) | 18.2.0 | UI library |
| [React Router DOM](https://reactrouter.com/) | 6.11.2 | Client-side routing |
| [React Scripts](https://create-react-app.dev/) | 5.0.1 | Build tooling (CRA) |
| CSS3 | — | Styling (per-screen CSS files) |
| [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins) | — | Typography |
| [Netlify](https://netlify.com) | — | Hosting & deployment |

---

## 📁 Project Structure

```
popx-app/
│
├── 📂 public/
│   └── index.html              # HTML entry point, loads Poppins font
│
├── 📂 src/
│   ├── App.js                  # Root component — defines all routes
│   ├── index.js                # React DOM render entry point
│   ├── index.css               # Global reset + phone frame styles
│   │
│   └── 📂 screens/             # One folder per screen
│       ├── LandingScreen.js    # Screen 1 — Welcome page
│       ├── LandingScreen.css   # Styles for landing screen
│       │
│       ├── LoginScreen.js      # Screen 2 — Sign in form
│       ├── LoginScreen.css     # Styles for login screen
│       │
│       ├── SignupScreen.js     # Screen 3 — Registration form
│       ├── SignupScreen.css    # Styles for signup screen
│       │
│       ├── ProfileScreen.js    # Screen 4 — Account settings
│       └── ProfileScreen.css   # Styles for profile screen
│
├── netlify.toml                # Netlify redirect rule for React Router
├── package.json                # Project metadata & dependencies
└── README.md                   # You are here!
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- **Node.js** v14 or higher → [Download](https://nodejs.org/)
- **npm** v6 or higher (comes with Node.js)
- **Git** → [Download](https://git-scm.com/)

Check your versions:
```bash
node --version    # should be v14+
npm --version     # should be v6+
git --version
```

---

### Installation & Running Locally

```bash
# Step 1: Clone the repository
git clone https://github.com/Lahari-410/popx-app.git

# Step 2: Navigate into the project directory
cd popx-app

# Step 3: Install all dependencies
npm install

# Step 4: Start the development server
npm start
```

The app will automatically open at **[http://localhost:3000](http://localhost:3000)**

> 💡 **Hot reload** is enabled — any changes you make to the code will instantly reflect in the browser without a manual refresh.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode at `localhost:3000` |
| `npm run build` | Creates an optimized production build in the `build/` folder |
| `npm test` | Launches the test runner |
| `npm run eject` | Ejects CRA config (one-way, irreversible) |

---

## 🗺️ Routing

This app uses **React Router DOM v6** for client-side navigation. All routes are defined in `src/App.js`.

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `LandingScreen` | Default / home page |
| `/login` | `LoginScreen` | Login form |
| `/signup` | `SignupScreen` | Registration form |
| `/profile` | `ProfileScreen` | User account page |

### Navigation Flow

```
Landing Screen
    ├── "Create Account" ──────────────→ Signup Screen
    │                                         │
    │                                         └── "Create Account" ──→ Profile Screen
    │
    └── "Already Registered? Login" ──→ Login Screen
                                              │
                                              └── "Login" (valid form) ──→ Profile Screen

Profile Screen
    └── "Back to Home" ──→ Landing Screen
```

### Why `netlify.toml`?

React Router handles routing on the **client side**. When a user visits `/login` directly or refreshes the page, Netlify would return a 404 because `/login` doesn't exist as a real file on the server.

The `netlify.toml` fixes this by redirecting **all routes** to `index.html`, letting React Router take over:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 🌐 Deployment

### ✅ Deployed on Netlify

**Live URL:** [https://sage-valkyrie-4ce4c3.netlify.app](https://sage-valkyrie-4ce4c3.netlify.app)

---

###  Drag & Drop (Fastest, No Account Setup Needed)

```bash
npm run build
```

1. Go to [netlify.com](https://netlify.com) → sign in (free account)
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag and drop the **`build/`** folder onto the Netlify dashboard
4. ✅ Your site goes live within seconds!



### 📤 Uploading to GitHub (Step-by-Step)

**Step 1 — Create a new repo on GitHub**
1. Go to [github.com](https://github.com) → click **"+"** → **"New repository"**
2. Name it `popx-app`, set to **Public**
3. Do NOT initialize with README (you already have one)
4. Click **"Create repository"**

**Step 2 — Push your code**

```bash
# Inside the popx-app folder:

# Initialize git
git init

# Stage all files
git add .

# First commit
git commit -m "Initial commit - PopX React JS app"

# Connect to GitHub (replace Lahari-410)
git remote add origin https://github.com/Lahari-410/popx-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Step 3 — Verify**

Visit `https://github.com/Lahari-410/popx-app` — all your files should be visible ✅

---

## 🎨 Design Reference

| Detail | Info |
|--------|------|
| Design Tool | Adobe XD |
| Design Link | [View on Adobe XD](https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd) |
| Total Screens | 4 |
| Layout | Mobile-first, centered on desktop |

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Purple | `#6C3BFF` | Buttons, active states |
| Light Purple | `#D9D0FF` | Secondary button background |
| Purple Label | `#C084FC` | Input labels & borders |
| Dark Text | `#1A1A2E` | Headings |
| Body Text | `#444444` | Input values |
| Muted Text | `#888888` | Subtitles, placeholders |
| White | `#FFFFFF` | Page background |

### Typography

- **Font Family:** [Poppins](https://fonts.google.com/specimen/Poppins) — loaded via Google Fonts
- **Weights:** 400 (Regular) · 500 (Medium) · 600 (SemiBold) · 700 (Bold)

---

## 👤 Author

**Lahari**

| Platform | Link |
|----------|------|
| 🌐 Portfolio | [your-portfolio.com](https://your-portfolio.com) |
| 💼 LinkedIn | [linkedin.com/in/your-profile](https://linkedin.com/in/lahari-bitla-0a5b6a399/) |
| 🐙 GitHub | [@Lahari-410](https://github.com/Lahari-410) |
| 📧 Email | your@email.com |


<div align="center">
  Made with ❤️ using React JS
</div>
