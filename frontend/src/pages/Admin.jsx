// src/pages/Admin.jsx

import React, { useState } from 'react';
import Login from '../components/Login';
import Dashboard from '../components/Dashboard';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (enteredPassword) => {
    // We just need to store the password to use it for API requests.
    // The real authentication happens on the backend.
    setPassword(enteredPassword);
    setIsLoggedIn(true);
  };

  // Conditionally render the correct component based on login state
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return <Dashboard password={password} />;
};

export default Admin;