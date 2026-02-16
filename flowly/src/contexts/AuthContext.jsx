import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('flowly_token');
    const userData = localStorage.getItem('flowly_user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock JWT authentication
    if (email === 'test@gmail.com' && password === '123456') {
      // Generate mock JWT token
      const mockToken = btoa(JSON.stringify({
        sub: '1',
        email: email,
        name: 'Alex',
        iat: Date.now(),
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      }));

      const userData = {
        id: '1',
        email: email,
        name: 'Alex',
        avatar: null
      };

      localStorage.setItem('flowly_token', mockToken);
      localStorage.setItem('flowly_user', JSON.stringify(userData));
      setUser(userData);

      return { success: true, user: userData };
    } else {
      return { 
        success: false, 
        error: 'Invalid email or password' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('flowly_token');
    localStorage.removeItem('flowly_user');
    setUser(null);
  };

  const isAuthenticated = () => {
    return !!user;
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
