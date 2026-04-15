# Application Routes & Navigation

## Route Map

```
┌─────────────────┐
│  Landing Page   │  (index.html)
│  (Public)       │
└────────┬────────┘
         │
         ├─ Auto-redirect if authenticated ──────┐
         │                                        │
         ├─ "Get Started" button ────────────────┼──┐
         │                                        │  │
         └─ "Learn More" scrolls to features     │  │
                                                  │  │
         ┌────────────────────────────────────────┘  │
         │                                            │
         ▼                                            ▼
┌─────────────────┐                          ┌─────────────────┐
│   Login Page    │                          │   Dashboard     │
│  (login.html)   │                          │(dashboard.html) │
└────────┬────────┘                          └────────┬────────┘
         │                                            │
         ├─ Auto-redirect if already logged in ──────┤
         │                                            │
         ├─ "Back to Home" link ──> Landing          │
         │                                            │
         ├─ Successful login ────────────────────────┤
         │                                            │
         └─ Invalid credentials (stay on login)      │
                                                      │
         ┌────────────────────────────────────────────┘
         │
         ├─ Protected: Redirect to login if not authenticated
         │
         ├─ Logo click ──> Landing (logs user out via landing redirect)
         │
         └─ "Logout" button ──> Login Page (clears session)
```

## Page-by-Page Route Configuration

### 1. Landing Page (index.html)
**Public Access:** Yes  
**Routes FROM this page:**
- ✅ **Get Started** → `login.html`
- ✅ **Learn More** → Smooth scroll to features section
- ✅ **Footer link** → `#about` (footer section)

**Routes TO this page:**
- ✅ From login via "Back to Home" link
- ✅ From dashboard via logo click (indirect - triggers re-auth)

**Authentication Logic:**
```javascript
// Auto-redirects authenticated users to dashboard
if (isAuth === 'true') {
    window.location.href = 'dashboard.html';
}
```

---

### 2. Login Page (login.html)
**Public Access:** Yes (but redirects if already logged in)  
**Routes FROM this page:**
- ✅ **Back to Home** → `index.html`
- ✅ **Successful login** → `dashboard.html`
- ✅ **Need help** → Alert with demo credentials info
- ✅ **Contact Administrator** → Alert with contact details

**Routes TO this page:**
- ✅ From landing via "Get Started" button
- ✅ From dashboard when not authenticated (auto-redirect)
- ✅ From dashboard via "Logout" button

**Authentication Logic:**
```javascript
// Prevents already-logged-in users from seeing login
if (isAuthenticated === 'true') {
    window.location.href = 'dashboard.html';
}

// On successful login
if (validCredentials) {
    // Store auth in localStorage or sessionStorage
    window.location.href = 'dashboard.html';
}
```

---

### 3. Dashboard (dashboard.html)
**Public Access:** No (Protected route)  
**Routes FROM this page:**
- ✅ **Logo click** → `index.html` (note: landing will redirect back if still authenticated)
- ✅ **Logout button** → `login.html` (after clearing auth)

**Routes TO this page:**
- ✅ From login page after successful authentication
- ✅ From landing page if already authenticated (auto-redirect)
- ✅ From login page if already authenticated (auto-redirect)

**Authentication Logic:**
```javascript
// Protects the dashboard - redirects if not authenticated
const isAuth = localStorage.getItem('slc_auth') || sessionStorage.getItem('slc_auth');
if (isAuth !== 'true') {
    window.location.href = 'login.html';
    return;
}

// On logout
function logout() {
    localStorage.removeItem('slc_auth');
    localStorage.removeItem('slc_user');
    sessionStorage.removeItem('slc_auth');
    sessionStorage.removeItem('slc_user');
    window.location.href = 'login.html';
}
```

---

## Authentication Flow

### Login Flow
```
1. User visits landing page
   ├─ If authenticated → Redirect to Dashboard
   └─ If not → Show landing page

2. User clicks "Get Started"
   └─ Navigate to login.html

3. User enters credentials
   ├─ Valid → Store auth → Redirect to dashboard.html
   └─ Invalid → Show error message (stay on login)
```

### Session Persistence
- **Remember Me (checked):** Uses `localStorage` (persists after browser close)
- **Remember Me (unchecked):** Uses `sessionStorage` (clears on browser close)

### Logout Flow
```
1. User clicks "Logout" button
   └─ Confirm logout

2. Clear authentication data
   ├─ Remove from localStorage
   └─ Remove from sessionStorage

3. Redirect to login.html
```

### Protected Route Access
```
1. User tries to access dashboard.html directly
   ├─ If authenticated → Show dashboard
   └─ If not → Redirect to login.html

2. User tries to access login.html while logged in
   └─ Redirect to dashboard.html
   
3. User tries to access landing while logged in
   └─ Redirect to dashboard.html
```

---

## URL Structure

| Page | URL | Authentication Required |
|------|-----|------------------------|
| Landing | `file:///path/to/index.html` | No |
| Login | `file:///path/to/login.html` | No (redirects if already authenticated) |
| Dashboard | `file:///path/to/dashboard.html` | Yes |

---

## Navigation Enhancement Features

### 1. Auto-Redirects
- ✅ Landing → Dashboard (if logged in)
- ✅ Login → Dashboard (if logged in)
- ✅ Dashboard → Login (if not logged in)

### 2. Interactive Elements
- ✅ Smooth scrolling on "Learn More" button
- ✅ Clickable logo in dashboard (returns to landing)
- ✅ Hover effects on all navigation links
- ✅ Confirmation dialogs for logout

### 3. User Experience
- ✅ Session persistence options (Remember Me)
- ✅ Current user display in dashboard header
- ✅ Clear navigation breadcrumbs
- ✅ Help and contact information dialogs

---

## Testing the Routes

### Test Case 1: First-Time User
1. Open `index.html` → Should show landing page
2. Click "Get Started" → Navigate to login page
3. Enter credentials → Redirect to dashboard
4. ✅ **Expected:** Smooth flow from landing → login → dashboard

### Test Case 2: Returning User (Remember Me)
1. Open `index.html` → Auto-redirect to dashboard
2. Close and reopen browser → Still logged in
3. ✅ **Expected:** Direct access to dashboard

### Test Case 3: Session User (No Remember Me)
1. Open `index.html` → Auto-redirect to dashboard
2. Close and reopen browser → Return to landing
3. ✅ **Expected:** Session cleared, must login again

### Test Case 4: Manual URL Access
1. Type `dashboard.html` in browser while logged out
2. ✅ **Expected:** Auto-redirect to login page

### Test Case 5: Logout
1. Click "Logout" in dashboard
2. Confirm logout
3. ✅ **Expected:** Redirect to login page, auth cleared

### Test Case 6: Back Button Navigation
1. Dashboard → Click logo → Landing
2. Landing → Auto-redirect to dashboard (if still authenticated)
3. ✅ **Expected:** Proper authentication state maintained

---

## Security Notes

⚠️ **Important:** This application uses **client-side authentication** which is suitable for demo/development purposes only.

For production deployment, you should:
- Implement server-side authentication
- Use secure tokens (JWT, etc.)
- Add HTTPS encryption
- Implement proper session management
- Add rate limiting for login attempts
- Use secure password hashing

---

## File Dependencies

```
Routes Configuration:
├── index.html (Landing)
│   └── Inline <script> for auth check
│
├── login.html (Login)
│   ├── auth.js (handles login & redirects)
│   └── Inline <script> for help/contact dialogs
│
└── dashboard.html (Dashboard)
    ├── Inline <script> for auth check & logout
    └── script.js (main application logic)
```

---

Last Updated: April 16, 2026
