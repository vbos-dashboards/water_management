# Route Testing Checklist

Use this checklist to verify all navigation routes are working correctly.

## ✅ Test Checklist

### Landing Page Tests (index.html)

- [ ] **Test 1.1:** Open `index.html` in browser
  - Expected: Landing page displays with logo, features, and buttons
  
- [ ] **Test 1.2:** Click "Learn More" button
  - Expected: Page smoothly scrolls to features section
  
- [ ] **Test 1.3:** Click "Get Started" button
  - Expected: Navigate to login page (login.html)

### Login Page Tests (login.html)

- [ ] **Test 2.1:** On login page, click "← Back to Home" link
  - Expected: Return to landing page (index.html)
  
- [ ] **Test 2.2:** Click "Need help?" link
  - Expected: Alert popup with demo credentials information
  
- [ ] **Test 2.3:** Click "Contact Administrator" link
  - Expected: Alert popup with contact information
  
- [ ] **Test 2.4:** Enter invalid credentials and submit
  - Expected: Error message appears, stay on login page
  
- [ ] **Test 2.5:** Enter valid credentials (admin/admin123) WITHOUT "Remember me"
  - Expected: Success message, redirect to dashboard
  
- [ ] **Test 2.6:** Logout, login again WITH "Remember me" checked
  - Expected: Success message, redirect to dashboard

### Dashboard Tests (dashboard.html)

- [ ] **Test 3.1:** Check dashboard header
  - Expected: Logo, username (Admin/Slc/Manager), and Logout button visible
  
- [ ] **Test 3.2:** Click the SLC logo in header
  - Expected: Navigate to landing page
  
- [ ] **Test 3.3:** After clicking logo, observe landing page behavior
  - Expected: Landing page auto-redirects back to dashboard (still authenticated)
  
- [ ] **Test 3.4:** Click "Logout" button and confirm
  - Expected: Redirect to login page

### Authentication Flow Tests

- [ ] **Test 4.1:** After logout, try to access dashboard.html directly
  - Expected: Auto-redirect to login page
  
- [ ] **Test 4.2:** Login with "Remember me" checked, then close browser
  - Expected: Open browser again, visit landing page, auto-redirect to dashboard
  
- [ ] **Test 4.3:** Login WITHOUT "Remember me", then close browser
  - Expected: Open browser again, visit landing page, stay on landing (not auto-redirect)
  
- [ ] **Test 4.4:** While logged in, try to access login.html directly
  - Expected: Auto-redirect to dashboard
  
- [ ] **Test 4.5:** While logged in, try to access index.html directly
  - Expected: Auto-redirect to dashboard

### Navigation Loop Tests

- [ ] **Test 5.1:** Complete navigation loop
  - Landing → "Get Started" → Login → (login) → Dashboard → "Logout" → Login → "Back to Home" → Landing
  - Expected: All navigation works smoothly
  
- [ ] **Test 5.2:** Authenticated navigation loop
  - Login → Dashboard → Logo click → Landing (auto-redirects) → Dashboard
  - Expected: Seamless authenticated navigation

### Browser Back/Forward Tests

- [ ] **Test 6.1:** Landing → Login → Dashboard, then click browser BACK button
  - Expected: Redirects to login (or dashboard if auth check redirects)
  
- [ ] **Test 6.2:** Dashboard → Logout → Login, then click browser BACK button
  - Expected: Attempts to access dashboard, redirects to login (not authenticated)

## 🔐 Demo Credentials

Use these for testing:

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Administrator |
| slc | water2026 | User |
| manager | manager123 | Manager |

## 🐛 Troubleshooting

### Issue: Infinite redirect loop
**Solution:** Clear browser localStorage and sessionStorage
```javascript
// Open browser console (F12) and run:
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Issue: Auto-redirect not working
**Solution:** Check browser console for JavaScript errors
- Press F12 to open developer tools
- Check Console tab for errors
- Verify auth values: `localStorage.getItem('slc_auth')`

### Issue: "Learn More" button not scrolling
**Solution:** Ensure JavaScript is enabled in browser
- Most modern browsers have JS enabled by default
- Try clicking the button again

### Issue: Login successful but not redirecting
**Solution:** Check browser console for errors
- Verify dashboard.html exists in same folder
- Check for JavaScript errors during redirect

## ✨ Expected Behaviors

### Public Pages
- ✅ Landing page (accessible to all)
- ✅ Login page (accessible to all, but redirects if authenticated)

### Protected Pages
- 🔒 Dashboard (requires authentication)

### Auto-Redirects
- Landing → Dashboard (if logged in)
- Login → Dashboard (if logged in)
- Dashboard → Login (if not logged in)

### Session Management
- **Remember Me ON:** Persists across browser close/open
- **Remember Me OFF:** Clears when browser closes

## 📝 Test Results

Record your test results:

**Date Tested:** _______________  
**Browser:** _______________  
**Tester:** _______________

**Results:**
- Landing Page: ⬜ Pass ⬜ Fail
- Login Page: ⬜ Pass ⬜ Fail
- Dashboard: ⬜ Pass ⬜ Fail
- Auth Flow: ⬜ Pass ⬜ Fail
- Navigation: ⬜ Pass ⬜ Fail

**Notes:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

✅ All routes have been wired and configured!
