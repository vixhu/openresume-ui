
# OpenResume

A modern resume-building platform designed to help individuals create professional, customizable, and ATS-friendly resumes through a simple and intuitive interface.

Build better resumes. Make better first impressions.

[![Website](https://img.shields.io/badge/Website-openresume.pro-16a34a?style=flat-square)](https://openresume.pro)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

## Overview

OpenResume simplifies the process of creating professional resumes by combining thoughtful interface design, customizable templates, and structured resume management.

This repository contains the frontend application, responsible for the resume-building experience, template presentation, user authentication interfaces, and communication with the OpenResume API.

**Website:** [openresume.pro](https://openresume.pro)

## Features

### Resume Builder

- Interactive resume-building interface
- Professional resume templates
- ATS-friendly resume layouts
- Structured resume sections
- Personal information management
- Professional summary management
- Education and work experience management
- Projects and portfolio information
- Skills, certifications, and achievements

### Templates & Customization

- Multiple resume template designs
- Portfolio templates
- Reusable template architecture
- Consistent typography and layouts
- Professional visual presentation

### Account Management

- User registration and login
- Email verification
- Password validation
- User profile management
- Profile image management
- Backend integration for resume persistence

### User Experience

- Clean and intuitive interface
- Responsive layouts
- Form validation and feedback
- Component-based interface architecture
- Consistent design patterns

## Design Philosophy

Creating a resume should be about presenting your experience, not struggling with formatting.

OpenResume focuses on reducing unnecessary complexity through structured inputs, thoughtful templates, and a straightforward resume-building workflow.

The goal is to make professional resume creation accessible to students, graduates, and experienced professionals.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js | Frontend application framework |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| JavaScript | Application logic |
| HTML | Resume and portfolio templates |
| CSS | Styling and responsive layouts |
| PostCSS | CSS processing |
| ESLint | Code quality |
| FastAPI | Backend API |
| OpenAPI | API specification |
| Vercel | Deployment infrastructure |
| Git & GitHub | Version control |

## System Architecture

```mermaid
flowchart LR
    A[User] --> B[Next.js Frontend]
    B --> C[Resume Builder]
    B --> D[Template Engine]
    B --> E[Authentication]
    C --> F[OpenResume API]
    E --> F
    F --> G[(MySQL Database)]
    F --> H[Cloudinary]
```

The application follows a decoupled frontend and backend architecture, allowing the user interface, application logic, and data storage to evolve independently.

## Repositories

| Repository | Description |
| --- | --- |
| [openresume-ui](https://github.com/vixhu/openresume-ui) | Frontend application and resume templates |
| [openresume-api](https://github.com/vixhu/openresume-api) | Backend API, authentication, and database operations |

## Project Structure

```text
openresume-ui/
├── public/                     # Static assets
├── src/                        # Application source code
├── templates/                  # Resume and portfolio templates
├── API_DOCUMENTATION.md        # API integration reference
├── AUTHENTICATION_SUMMARY.md   # Authentication documentation
├── BUGFIX_REDESIGN.md          # Development and redesign notes
├── FEATURE_COMPARISON.md       # Feature documentation
├── QUICKSTART.md               # Getting started guide
├── UI_STRUCTURE.md             # UI architecture documentation
├── eslint.config.js            # Linting configuration
├── index.html                  # HTML entry file
├── logo.png                    # Application branding
├── next.config.ts              # Next.js configuration
├── openapi.json                # OpenAPI specification
├── package.json                # Dependencies and scripts
├── package-lock.json           # Dependency lock file
├── postcss.config.mjs          # CSS processing configuration
├── tsconfig.json               # TypeScript configuration
├── vercel.json                 # Deployment configuration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Running OpenResume API instance

### 1. Clone the repository

```bash
git clone https://github.com/vixhu/openresume-ui.git
cd openresume-ui
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the backend

Set up the backend by following the instructions in the [OpenResume API repository](https://github.com/vixhu/openresume-api).

Configure the frontend with the appropriate backend API URL and required environment settings.

Keep sensitive credentials outside the frontend source code.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Code Quality

Run ESLint:

```bash
npx eslint .
```

Check TypeScript types:

```bash
npx tsc --noEmit
```

## Documentation

Additional technical documentation is available within the repository.

| Document | Description |
| --- | --- |
| [Quick Start](./QUICKSTART.md) | Application setup guide |
| [API Documentation](./API_DOCUMENTATION.md) | Backend integration reference |
| [Authentication](./AUTHENTICATION_SUMMARY.md) | Authentication architecture |
| [UI Structure](./UI_STRUCTURE.md) | Frontend organization |
| [Feature Comparison](./FEATURE_COMPARISON.md) | Application feature reference |
| [OpenAPI Specification](./openapi.json) | Structured API specification |

## Deployment

The repository includes Vercel deployment configuration and has deployment history through GitHub Pages.

Before deploying, configure the backend API connection, environment variables, and platform-specific build settings.

## Development Principles

- Component-driven development
- Separation of concerns
- Reusable resume templates
- Consistent design systems
- Structured form validation
- Maintainable frontend architecture
- Performance-conscious development
- Accessibility-conscious interface design

## Roadmap

Potential future improvements:

- [ ] AI-powered resume suggestions
- [ ] ATS compatibility scoring
- [ ] Job description-based resume optimization
- [ ] Resume version history
- [ ] Multiple resumes per account
- [ ] Advanced template customization
- [ ] Public resume sharing
- [ ] Cover letter builder
- [ ] LinkedIn profile import
- [ ] Multilingual resume support
- [ ] Automated frontend testing

## Author

Designed and developed by **Viswajith KS**.

[GitHub](https://github.com/vixhu)

---

Your experience deserves a better presentation.
