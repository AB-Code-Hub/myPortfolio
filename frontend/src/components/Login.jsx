// src/components/Login.jsx

import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the entered password up to the parent Admin page
    onLogin(password);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8 gradient-text">Admin Access</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Admin Password"
            required
            className="w-full bg-gray-800 p-3 rounded text-center focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
          />
          <button 
            type="submit" 
            className="w-full bg-sky-600 p-3 rounded font-semibold hover:bg-sky-500 transition-colors"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;