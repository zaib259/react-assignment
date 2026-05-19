import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Register from './pages/Register';
import Login from './pages/Login'; 
import ForgotPassword from './Pages/ForgetPassword';

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) setLoggedInUser(user);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar user={loggedInUser} setUser={setLoggedInUser} />
        <Routes>
          <Route path="/" element={<div className="text-center mt-20 text-2xl font-bold">Welcome Home!</div>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setLoggedInUser} />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;