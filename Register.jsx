import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import InputField from '../Component/InputField';

const Register = () => {
  const [data, setData] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (data.password !== data.confirmPassword) return alert("Passwords don't match!");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === data.email)) return alert("Email already exists!");

    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully!");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] p-4">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
        <InputField label="Full Name" icon={<User size={18}/>} type="text" placeholder="Full Name" onChange={(e) => setData({...data, fullName: e.target.value})} required />
        <InputField label="Email" icon={<Mail size={18}/>} type="email" placeholder="Email" onChange={(e) => setData({...data, email: e.target.value})} required />
        <InputField label="Password" icon={<Lock size={18}/>} type="password" placeholder="Password" onChange={(e) => setData({...data, password: e.target.value})} required />
        <InputField label="Confirm Password" icon={<Lock size={18}/>} type="password" placeholder="Confirm Password" onChange={(e) => setData({...data, confirmPassword: e.target.value})} required />
        <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2 cursor-pointer mt-4">
          <UserPlus size={20}/> Register
        </button>
      </form>
    </div>
  );
};

export default Register;