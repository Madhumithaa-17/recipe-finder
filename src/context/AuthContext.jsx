import React, { createContext, useState, useEffect, useContext } from 'react';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('tastyUser'));
    if (storedUser) setUser(storedUser);
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('tastyUsers') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('tastyUser', JSON.stringify(found));
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('tastyUsers') || '[]');
    if (users.find(u => u.email === email)) return false;
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('tastyUsers', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('tastyUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {

    setUser(null);
    localStorage.removeItem('tastyUser');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};


