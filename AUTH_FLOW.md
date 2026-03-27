# 🔐 SheCanCode Portal – Full Authentication Flow

## 📌 Overview
This document defines the complete authentication system for the SheCanCode Portal, including:

- Sign Up (Registration)
- Email Verification
- Login (Sign In)
- Social Login (Google & GitHub)
- Forgot Password / Reset Password
- Proper Redirection Flow

---

## 🧭 User Journey (Full Flow)

---

### 🏠 1. Homepage

#### Features
- Background image with overlay
- Typing animation header(welcome to SheCanCode Student Portal)
- CTA button: **Get Started**

#### Action
- Redirects to `/login/portal`

---

## 🔑 2. Login (Sign In) 
 

### 📍 Route


### 📝 Fields
- Email
- Password

### 🔘 Options
- Sign In button
- “Don’t have an account? Sign Up”
- “Forgot Password?”
- Continue with Google
- Continue with GitHub

### ✅ Behavior
- Valid credentials → redirect to `/portal/dashboard`
- Invalid → show error message

note: when is a first time on this platform there will be 3 steps to complete before goes to the dashboard (`/portal/profile/complete-your-profile`)
### 📝 Fields
(step 1 personal info)
- Full name *
- Date of birth *
- Gender(fixed to be female)
- Nationality(Rwandan /refugee)*
if refugee then opens other fields (required)like
- Country of origin
- Refugee support documents(upload)

(step 2 Academic info)
- Academic status (final year student , graduate , currently a student but not in a final year)
  then provide the university name 
- Stack you have selected for(Frontend /backend /web fundamentals)

(step3 terms & conditions)
- i read and understand the academic policy(checkbox) 
- I agree to the terms and conditions  (checkbox)

CTA buttons : back , next , complete 

all steps completed and clicks complete   -> redirects to `/dashboard`
---

## 🆕 3. Sign Up (Registration)

### 📍 Route

### 📝 Fields
- Email
- Password
- Confirm Password

---

## 🔒 Password Requirements

- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 number
- At least 1 special character

### ✅ Regex
^(?=.[A-Z])(?=.\d)(?=.[@$!%?&]).{8,}$


---

## 🧠 Password Validation UI

Display live checklist:

- ⬜ Minimum 8 characters  
- ⬜ Uppercase letter  
- ⬜ Number  
- ⬜ Special character  

✔ Each requirement updates in real time

---

## ✅ Behavior

- If valid:
  - Create account
  - Send verification email
  - Redirect to `/verify-email`

---

## 📧 4. Email Verification

### 📍 Route

/verify-email


### Flow
1. User receives email with verification link
2. Click → redirected to:


/verify-success


### ✅ After Verification
- Account activated
- Redirect to `/login`

---

## 🔄 5. Forgot Password

### 📍 Route

/forgot-password


### 📝 Field
- Email

### ✅ Behavior
- Send reset link
- Redirect to:


/check-email


---

## 🔑 6. Reset Password

### 📍 Route

/reset-password?token=XYZ


### 📝 Fields
- New Password
- Confirm Password

### Rules
- Must follow password regex

### ✅ Behavior
- Update password
- Redirect to `/login`

---

## 🌐 7. Social Authentication

### Providers
- Google
- GitHub

### Flow
1. Click provider
2. OAuth authentication
3. If success:
   - Create account (if new)
   - Redirect to `/dashboard`

---

## 🔐 8. Protected Route (Dashboard)

### 📍 Route

/dashboard


### Behavior
- Accessible only if authenticated
- Otherwise → redirect to `/login`

---


