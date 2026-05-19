import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center px-8">
      <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
        SaylaniAuth
      </Link>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span className="text-gray-700">Hi, <span className="font-bold text-purple-600">{user.fullName}</span></span>
            <button onClick={handleLogout} className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition cursor-pointer">
              <LogOut size={18}/> Logout
            </button>
          </>
        ) : (
          <div className="flex gap-4">
            <Link to="/login" className="text-gray-600 font-medium py-2 hover:text-purple-600 transition">Login</Link>
            <Link to="/register" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;