// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../component/BackButton";
import {AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";


export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
   const [passwordError, setPasswordError] = useState("");
  

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const role = localStorage.getItem("role");

    if (user && user.email === email && user.password === password) {
      if (role === "buyer") {
        navigate("/buyer-dashboard");
      } else {
        navigate("/seller-dashboard");
      }
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 relative">
 
    {/* <div className="flex justify-center items-center min-h-screen bg-gray-100"> */}
    {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h1>
        <p className="text-center text-gray-500 mb-6">
          Login to your <span className="text-blue-500 font-semibold">BitzMatch</span> account
        </p>
      <form onSubmit={handleLogin} className="space-y-5">
        <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
         className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        /></div>

     {/* Password */}
     <div className="relative">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none" />
        <span
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
            </span>
            {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
          </div>
       
    {/* Login Button */}
        <button
          type="submit"
           className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition">
          Login
        </button>
      </form>
       {/* Sign up link */}
        <p className="mt-6 text-center text-gray-600">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signin")}
            className="text-blue-500 font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
        {/* Back Button */}
        <div className="mt-5 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition">
        <BackButton />
        </div>

    </div>
    </div>
  );
}


