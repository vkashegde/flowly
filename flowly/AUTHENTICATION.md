# Flowly Authentication System

## Overview

The Flowly app includes a complete JWT-based authentication system with protected routes, persistent sessions, and a beautiful login interface.

## Features

✅ **JWT Token Authentication**
- Mock JWT token generation
- Token stored in localStorage
- Automatic session persistence

✅ **Protected Routes**
- Dashboard and app features require authentication
- Automatic redirect to login page for unauthenticated users
- Automatic redirect to dashboard for already authenticated users on login page

✅ **Auth Context**
- Global authentication state management
- Easy access to user data throughout the app
- Login/logout functionality

✅ **Beautiful Login Page**
- Matches the Flowly design system
- Glassmorphic UI with animations
- Demo credentials display
- Form validation
- Loading states

## Demo Credentials

```
Email: test@gmail.com
Password: 123456
```

## File Structure

```
src/
├── contexts/
│   └── AuthContext.jsx          # Authentication state management
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx   # Route protection wrapper
│   ├── dashboard/
│   │   ├── Sidebar.jsx          # Dashboard sidebar with logout
│   │   ├── DashboardHeader.jsx  # Header with user info
│   │   ├── MainFocus.jsx        # Main focus card with timer
│   │   ├── DailyTasks.jsx       # Task list component
│   │   ├── HabitProgress.jsx    # Circular progress charts
│   │   └── WeeklySummary.jsx    # Weekly productivity chart
│   └── layout/
│       └── DashboardLayout.jsx  # Dashboard wrapper layout
├── pages/
│   ├── LandingPage.jsx          # Public landing page
│   ├── Login.jsx                # Login page
│   └── Dashboard.jsx            # Main dashboard page
└── App.jsx                      # Route configuration
```

## How It Works

### 1. Authentication Flow

```javascript
// User visits /dashboard
→ ProtectedRoute checks authentication
→ If not authenticated: redirect to /login
→ If authenticated: show dashboard

// User logs in
→ Submit credentials
→ Validate (email: test@gmail.com, password: 123456)
→ Generate mock JWT token
→ Store token + user data in localStorage
→ Update auth context
→ Redirect to /dashboard
```

### 2. Using the Auth Context

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();

  // Access user data
  console.log(user); // { id, email, name, avatar }

  // Check if authenticated
  if (isAuthenticated()) {
    // User is logged in
  }

  // Login
  const handleLogin = async () => {
    const result = await login('test@gmail.com', '123456');
    if (result.success) {
      // Login successful
    } else {
      // Show error: result.error
    }
  };

  // Logout
  const handleLogout = () => {
    logout(); // Clears localStorage and redirects
  };
}
```

### 3. Protected Routes

```javascript
// In App.jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### 4. JWT Token Structure

The mock JWT token is base64 encoded and contains:

```javascript
{
  sub: '1',              // User ID
  email: 'test@gmail.com',
  name: 'Alex',
  iat: 1234567890,       // Issued at timestamp
  exp: 1234654290        // Expiration (24 hours)
}
```

## Pages

### Landing Page (`/`)
- Public marketing page
- Features, CTA, Footer
- "Log In" and "Get Started" buttons link to `/login`

### Login Page (`/login`)
- Email and password form
- Demo credentials info box
- Error handling
- Loading states
- Auto-redirect if already authenticated

### Dashboard (`/dashboard`)
- Protected route (requires authentication)
- Shows user's name in header
- Main Focus card with timer
- Daily Tasks list
- Habit Progress circular charts
- Weekly Summary chart
- Sidebar navigation
- Logout button

## Customization

### Change Demo Credentials

Edit `src/contexts/AuthContext.jsx`:

```javascript
const login = async (email, password) => {
  if (email === 'YOUR_EMAIL' && password === 'YOUR_PASSWORD') {
    // ...
  }
};
```

### Add Real Backend Integration

Replace the mock authentication in `AuthContext.jsx`:

```javascript
const login = async (email, password) => {
  try {
    const response = await fetch('YOUR_API_URL/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('flowly_token', data.token);
      localStorage.setItem('flowly_user', JSON.stringify(data.user));
      setUser(data.user);
      return { success: true, user: data.user };
    } else {
      return { success: false, error: data.message };
    }
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
};
```

### Add Token Validation

Add API call to validate token on app load:

```javascript
useEffect(() => {
  const validateToken = async () => {
    const token = localStorage.getItem('flowly_token');
    if (token) {
      try {
        const response = await fetch('YOUR_API_URL/validate', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        } else {
          // Invalid token, clear storage
          localStorage.removeItem('flowly_token');
          localStorage.removeItem('flowly_user');
        }
      } catch (error) {
        console.error('Token validation failed:', error);
      }
    }
    setLoading(false);
  };
  
  validateToken();
}, []);
```

## Security Notes

⚠️ **Current Implementation**
- This is a **demo/mock authentication** system
- Passwords are validated client-side only
- No real encryption or hashing
- Token is just base64 encoded data (not cryptographically signed)

🔒 **For Production**
- Use a real backend authentication service
- Implement proper JWT signing with secret keys
- Use HTTPS only
- Add token refresh mechanism
- Implement proper password hashing (bcrypt, argon2)
- Add rate limiting
- Implement CSRF protection
- Use secure, httpOnly cookies for tokens
- Add two-factor authentication
- Implement proper session management

## Dashboard Features

### Main Focus Card
- Current task focus
- Timer functionality
- Time tracking (spent today)
- Streak counter

### Daily Tasks
- Interactive task list
- Checkbox completion
- Priority levels (High, Medium, Low)
- Strikethrough for completed tasks

### Habit Progress
- Two circular progress charts
- Animated SVG progress rings
- Percentage display
- Deep Work and Hydration tracking

### Weekly Summary
- 7-day productivity chart
- Animated bar heights
- Average productivity percentage
- Growth indicator

## Next Steps

1. **Add Real Backend**: Connect to your API
2. **Email Verification**: Add email confirmation flow
3. **Password Reset**: Implement forgot password feature
4. **Social Login**: Add Google/GitHub OAuth
5. **User Profile**: Add profile editing page
6. **Settings**: Add user preferences and settings page

## Support

For questions or issues, please refer to the main README.md or contact support.
