# 🎨 UI Component Structure

## Page Layouts

### 1. Login Page (`/login`)
```
┌─────────────────────────────────────────┐
│                                         │
│              [User Icon]                │
│          Welcome back                   │
│     Log in to manage your links         │
│                                         │
│  Email                                  │
│  ┌───────────────────────────┐         │
│  │ 📧 you@example.com        │         │
│  └───────────────────────────┘         │
│                                         │
│  Password              Forgot?          │
│  ┌───────────────────────────┐         │
│  │ 🔒 ••••••••               │         │
│  └───────────────────────────┘         │
│                                         │
│  ┌───────────────────────────┐         │
│  │     Sign in         →     │         │
│  └───────────────────────────┘         │
│                                         │
│  Don't have an account? Create one      │
│                                         │
└─────────────────────────────────────────┘
```

### 2. Register Page (`/register`) - Step 1
```
┌─────────────────────────────────────────┐
│                                         │
│           [UserPlus Icon]               │
│         Claim your link                 │
│   Join thousands sharing their world    │
│                                         │
│  Username                               │
│  ┌───────────────────────────┐         │
│  │ 👤 your_brand             │         │
│  └───────────────────────────┘         │
│                                         │
│  Email                                  │
│  ┌───────────────────────────┐         │
│  │ 📧 you@example.com        │         │
│  └───────────────────────────┘         │
│                                         │
│  Password                               │
│  ┌───────────────────────────┐         │
│  │ 🔒 Choose a strong pass   │         │
│  └───────────────────────────┘         │
│  ▓▓▓▓▓ (strength indicator)            │
│  ✓ 8+ characters    ✓ Uppercase        │
│  ✓ Lowercase        ✓ Number           │
│  ✓ Special character                   │
│                                         │
│  ┌───────────────────────────┐         │
│  │   Sign up        ➕       │         │
│  └───────────────────────────┘         │
│                                         │
│  Already have an account? Sign in       │
│                                         │
└─────────────────────────────────────────┘
```

### 3. Register Page - Step 2 (OTP Verification)
```
┌─────────────────────────────────────────┐
│                                         │
│           [Shield Icon]                 │
│       Verify Your Email                 │
│  We've sent a 6-digit code to          │
│       test@example.com                  │
│                                         │
│  Verification Code                      │
│  ┌───────────────────────────┐         │
│  │      0 0 0 0 0 0          │         │
│  └───────────────────────────┘         │
│                                         │
│  ┌───────────────────────────┐         │
│  │   Verify Email     ✓      │         │
│  └───────────────────────────┘         │
│                                         │
│  ← Back to registration                 │
│                                         │
└─────────────────────────────────────────┘
```

### 4. Register Page - Step 3 (Success)
```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│          [CheckCircle Icon]             │
│            (Green)                      │
│                                         │
│        Email Verified!                  │
│                                         │
│  Your account is now active.            │
│  Redirecting to login...                │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

### 5. Forgot Password Page - Step 1
```
┌─────────────────────────────────────────┐
│                                         │
│            [Mail Icon]                  │
│       Forgot Password?                  │
│  No worries, we'll send you reset      │
│         instructions                    │
│                                         │
│  Email                                  │
│  ┌───────────────────────────┐         │
│  │ 📧 you@example.com        │         │
│  └───────────────────────────┘         │
│                                         │
│  ┌───────────────────────────┐         │
│  │  Send Reset Code   📤     │         │
│  └───────────────────────────┘         │
│                                         │
│  ← Back to login                        │
│                                         │
└─────────────────────────────────────────┘
```

### 6. Forgot Password Page - Step 2 (OTP)
```
┌─────────────────────────────────────────┐
│                                         │
│           [Shield Icon]                 │
│       Verify Your Email                 │
│  We've sent a 6-digit code to          │
│       test@example.com                  │
│                                         │
│  Verification Code                      │
│  ┌───────────────────────────┐         │
│  │      0 0 0 0 0 0          │         │
│  └───────────────────────────┘         │
│                                         │
│  ┌───────────────────────────┐         │
│  │    Verify Code            │         │
│  └───────────────────────────┘         │
│                                         │
│  Didn't receive the code? Resend        │
│                                         │
│  ← Back to email                        │
│                                         │
└─────────────────────────────────────────┘
```

### 7. Forgot Password Page - Step 3 (Success)
```
┌─────────────────────────────────────────┐
│                                         │
│           [Shield Icon]                 │
│     Verification Complete               │
│                                         │
│  You can now reset your password        │
│                                         │
│  ┌───────────────────────────┐         │
│  │ Continue to Reset Password│         │
│  └───────────────────────────┘         │
│                                         │
└─────────────────────────────────────────┘
```

### 8. Reset Password Page
```
┌─────────────────────────────────────────┐
│                                         │
│            [Lock Icon]                  │
│        Set New Password                 │
│  Choose a strong password for your      │
│            account                      │
│                                         │
│  New Password                           │
│  ┌───────────────────────────┐         │
│  │ 🔒 Choose a strong pass   │         │
│  └───────────────────────────┘         │
│  ▓▓▓▓▓ (strength indicator)            │
│  ✓ 8+ characters    ✓ Uppercase        │
│  ✓ Lowercase        ✓ Number           │
│  ✓ Special character                   │
│                                         │
│  Confirm Password                       │
│  ┌───────────────────────────┐         │
│  │ 🔒 Confirm your password  │         │
│  └───────────────────────────┘         │
│  ✓ Passwords match                     │
│                                         │
│  ┌───────────────────────────┐         │
│  │  Reset Password    🔒     │         │
│  └───────────────────────────┘         │
│                                         │
│  Remember your password? Sign in        │
│                                         │
└─────────────────────────────────────────┘
```

## Color Scheme

### Primary Colors:
- **Indigo**: `#6366f1` - Primary buttons, accents
- **Violet**: `#8b5cf6` - Secondary accents, gradients
- **Green**: `#10b981` - Success states, checkmarks
- **Red**: `#f87171` - Error states, validation failures

### Background Colors:
- **Primary**: `#0a0a0a` - Main background
- **Secondary**: `#141414` - Input fields
- **Tertiary**: `#1f1f1f` - Hover states

### Text Colors:
- **Primary**: `#ffffff` - Main text
- **Secondary**: `#a1a1aa` - Labels, hints

## Animations

### Entry Animations:
- **Fade In + Slide Up**: Pages and panels
- **Scale Up**: Icons and success states
- **Height Expand**: Error messages

### Interaction Animations:
- **Button Hover**: Lift effect with shadow
- **Input Focus**: Border color change + glow
- **Loading States**: Pulse animation

### Transition Animations:
- **Step Navigation**: Slide transitions
- **Success/Error**: Scale + fade animations

## Responsive Breakpoints

- **Desktop**: > 768px (full padding, large cards)
- **Tablet/Mobile**: ≤ 768px (reduced padding, adjusted font sizes)

## Accessibility Features

✅ **Semantic HTML**: Proper use of `<label>`, `<input>`, `<button>`
✅ **Focus States**: Clear focus indicators with outline
✅ **ARIA Labels**: Screen reader support
✅ **Keyboard Navigation**: Full keyboard accessibility
✅ **Color Contrast**: WCAG AA compliant
✅ **Loading States**: Visual feedback for all actions

## Icon Library (Lucide React)

- 👤 `User` - Profile, username
- 📧 `Mail` - Email fields
- 🔒 `Lock` - Password fields
- ✓ `CheckCircle` - Success states
- 🛡️ `Shield` - Security, verification
- ➕ `UserPlus` - Registration
- 🔑 `LogIn` - Login action
- ← `ArrowLeft` - Back navigation
- 📤 `Send` - Submit actions
- ⚠️ `AlertCircle` - Error states

## Glass-morphism Effect

```css
background: rgba(20, 20, 20, 0.6);
backdrop-filter: blur(16px);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 24px;
```

This creates a frosted glass effect that's modern and elegant.

## Gradient Effects

### Button Gradient:
```css
background: linear-gradient(135deg, #6366f1, #8b5cf6);
```

### Text Gradient:
```css
background: linear-gradient(135deg, #a5b4fc, #d8b4fe);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

### Background Gradient:
```css
radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.1), transparent),
radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.1), transparent);
```

---

**Design System**: Modern, clean, accessible
**Framework**: React + Framer Motion
**Icon Set**: Lucide React
**Animation Library**: Framer Motion
