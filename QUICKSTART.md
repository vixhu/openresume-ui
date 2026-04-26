# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v18 or higher)
- Python 3.8+
- MySQL database
- Backend API running on `http://localhost:8000`

## Setup Instructions

### 1. Install Frontend Dependencies
```bash
cd C:\Users\V\OneDrive\Desktop\linked-ui
npm install
```

### 2. Start Backend API (if not already running)
```bash
cd C:\Users\V\OneDrive\Desktop\linked-api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 3. Start Frontend Development Server
```bash
cd C:\Users\V\OneDrive\Desktop\linked-ui
npm run dev
```

The application will be available at: `http://localhost:5173`

## Available Routes

- `/` - Redirects to login
- `/login` - Login page
- `/register` - Registration page with email verification
- `/forgot-password` - Forgot password flow with OTP
- `/reset-password?token=xxx` - Reset password page
- `/dashboard` - Protected dashboard (requires authentication)
- `/:username` - Public profile page

## Testing the Authentication Flow

### Test Registration:
1. Go to `http://localhost:5173/register`
2. Enter username: `testuser`
3. Enter email: `test@example.com`
4. Enter password: `Test@123` (meets all requirements)
5. Click "Sign up"
6. Check your email for OTP code
7. Enter the 6-digit code
8. Click "Verify Email"
9. You'll be redirected to login

### Test Login:
1. Go to `http://localhost:5173/login`
2. Enter your email and password
3. Click "Sign in"
4. You'll be redirected to dashboard

### Test Forgot Password:
1. Go to `http://localhost:5173/login`
2. Click "Forgot?" link
3. Enter your email
4. Click "Send Reset Code"
5. Check email for OTP
6. Enter 6-digit code
7. Click "Verify Code"
8. Enter new password (must meet requirements)
9. Confirm password
10. Click "Reset Password"
11. You'll be redirected to login

## Environment Configuration

By default, the frontend uses relative API paths in development and routes them through Vite's dev proxy (to avoid browser CORS issues).

To configure API targets, create a `.env` file:
```bash
# Absolute backend URL (used by axios baseURL). Leave empty in local dev.
VITE_API_BASE_URL=

# Backend target used by Vite dev proxy.
VITE_API_PROXY_TARGET=http://127.0.0.1:8000
```

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### CORS Issues
If you run with Vite dev proxy (default), requests are same-origin from the browser and typically avoid CORS errors in development.

If you set `VITE_API_BASE_URL` to an absolute backend URL, your backend must allow your frontend origin (for example `http://localhost:5173`):
```python
# In your FastAPI app
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### OTP Not Received
- Check that your Resend API key is configured in the backend `.env` file
- Check spam folder
- Ensure email service is working in backend logs

### Token Errors
- Clear localStorage: `localStorage.clear()`
- Clear browser cookies
- Restart both frontend and backend

## Features Overview

✅ **Registration with Email Verification**
- Multi-step form with OTP verification
- Real-time password validation
- Visual password strength indicator

✅ **Secure Login**
- JWT-based authentication
- Automatic token refresh
- Persistent sessions with HTTP-only cookies

✅ **Password Reset**
- OTP-based verification
- Secure token system
- Strong password requirements

✅ **Modern UI/UX**
- Glass-morphism design
- Smooth animations with Framer Motion
- Fully responsive (mobile, tablet, desktop)
- Dark theme with gradient accents

✅ **Security**
- Password hashing on backend
- Token expiration
- OTP expiration (10 minutes)
- Protected routes

## Support

For issues or questions:
1. Check backend API logs
2. Check browser console for errors
3. Verify all environment variables are set
4. Ensure database is running and connected

---

**Happy Coding! 🎉**
