```markdown
# GLUCK Platform Authentication

## Overview
Authentication system for GLUCK platform implementing multiple sign-in methods and account linking capabilities.
> Last Updated: 2025-01-17 12:35:28 UTC  
> Maintainer: YashKhairnar

## Features
- 🔐 Multiple Authentication Methods (Email/Password, Google OAuth, Kakao OAuth)
- 🔄 Account Linking
- 🛡️ Secure Session Management
- ⚡ Fast Authentication Flow

## Authentication Flow

### 1. Initial Entry
```text
User visits GLUCK platform
└─ Choose: Login or Register
```

### 2. Login Options
```text
A. Email/Password Login
   └─ Enter credentials
      ├─ Valid → Dashboard
      └─ Invalid → Error + Retry

B. OAuth (Google/Kakao)
   └─ Provider authentication
      ├─ Existing email → Link/Update
      └─ New email → Create account
```

### 3. Registration Flow
```text
A. Email/Password
   └─ New user details
      ├─ Email exists → Error
      └─ Email new → Create account

B. OAuth Registration
   └─ Provider (Google/Kakao)
      └─ OAuth permissions
          └─ Create account
```

### 4. Account Linking
```text
OAuth Sign-in
├─ Check email
│  ├─ Existing + Password → Link accounts
│  ├─ Existing no Password → Update profile
│  └─ New email → Create account
```

## Setup

### Environment Variables
```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
KAKAO_CLIENT_ID=
KAKAO_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
DATABASE_URL=
```

### Dependencies
```bash
npm install next-auth @auth/prisma-adapter bcrypt
```

### Database Setup
```bash
npx prisma generate
npx prisma db push
```

## Security Features
- 🔒 Password Hashing (bcrypt)
- 🔐 JWT Session Management
- 🛡️ CSRF Protection
- 🔑 Secure Cookie Handling
- 📍 Rate Limiting

## Error Handling
- Invalid credentials
- Duplicate emails
- OAuth failures
- Network issues

## License
MIT License
```