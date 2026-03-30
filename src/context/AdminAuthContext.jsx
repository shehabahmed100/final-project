import React, { createContext, useContext, useEffect, useState } from 'react';

const AdminAuthContext = createContext();
const DEFAULT_CREDENTIALS = { username: 'admin', password: 'admin123' };

const getStoredCredentials = () => {
  const saved = localStorage.getItem('adminCredentials');
  if (!saved) return DEFAULT_CREDENTIALS;

  try {
    return JSON.parse(saved);
  } catch {
    return DEFAULT_CREDENTIALS;
  }
};

const setStoredCredentials = (credentials) => {
  localStorage.setItem('adminCredentials', JSON.stringify(credentials));
};

export const AdminAuthProvider = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return localStorage.getItem('adminAuthenticated') === 'true';
  });
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    localStorage.setItem('adminAuthenticated', isAdminAuthenticated ? 'true' : 'false');
  }, [isAdminAuthenticated]);

  const login = ({ username, password }) => {
    setAuthError(null);
    const { username: storedUser, password: storedPassword } = getStoredCredentials();

    if (username.trim() === storedUser && password === storedPassword) {
      setIsAdminAuthenticated(true);
      return true;
    }

    setAuthError('اسم المستخدم أو كلمة المرور غير صحيحة.');
    return false;
  };

  const signup = ({ username, password, confirmPassword }) => {
    setAuthError(null);

    if (!username.trim() || !password || !confirmPassword) {
      setAuthError('جميع الحقول مطلوبة.');
      return false;
    }

    if (password !== confirmPassword) {
      setAuthError('كلمة المرور وتأكيدها غير متطابقين.');
      return false;
    }

    setStoredCredentials({ username: username.trim(), password });
    return true;
  };

  const logout = () => {
    setIsAdminAuthenticated(false);
    setAuthError(null);
  };

  return (
    <AdminAuthContext.Provider value={{ isAdminAuthenticated, login, signup, logout, authError }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
