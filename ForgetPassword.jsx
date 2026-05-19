import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import InputField from '../Component/InputField';

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email);

    if (user) {
     
      alert(`Password found! Your password is: ${user.password}`);
    } else {
      alert("No account found with this email address.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] p-4">
      <form onSubmit={handleReset} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Reset Password</h2>
          <p className="text-gray-500 mt-2">Enter your email to recover your password</p>
        </div>

        <InputField 
          label="Registered Email" 
          icon={<Mail size={18}/>} 
          type="email" 
          placeholder="your@email.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />

        <button type="submit" className="w-full bg-gray-800 text-white py-3 rounded-lg font-bold mt-2 hover:bg-black transition cursor-pointer">
          Recover Password
        </button>

        <Link to="/login" className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500 hover:text-purple-600 transition">
          <ArrowLeft size={16}/> Back to Login
        </Link>
      </form>
    </div>
  );
};

export default ForgotPassword;