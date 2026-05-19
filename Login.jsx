import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import InputField from '../Component/InputField';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
  
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    
   
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      localStorage.setItem("currentUser", JSON.stringify(foundUser)); 
      setUser(foundUser); 
      alert("Login Successful!");
      navigate("/"); 
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Please enter your details</p>
        </div>

        <InputField 
          label="Email Address" 
          icon={<Mail size={18}/>} 
          type="email" 
          placeholder="your@email.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />

        <InputField 
          label="Password" 
          icon={<Lock size={18}/>} 
          type="password" 
          placeholder="••••••••" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />

        <div className="text-right mb-6">
          <Link to="/forgot-password" name="forget" className="text-sm text-purple-600 hover:underline font-medium">
            Forgot Password?
          </Link>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-200">
          <LogIn size={20}/> Login
        </button>

        <p className="text-center mt-6 text-gray-600 text-sm">
          Don't have an account? <Link to="/register" className="text-purple-600 font-bold hover:underline">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;