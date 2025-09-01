import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigate
import BackButton from "../component/BackButton";
 
export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("Buyer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");
 
  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };
 
  const checkPasswordStrength = (value) => {
    if (value.length < 6) {
      setPasswordStrength("Weak");
    } else if (/[A-Z]/.test(value) && /\d/.test(value) && value.length >= 8) {
      setPasswordStrength("Strong");
    } else {
      setPasswordStrength("Medium");
    }
  };
 
  const validate = () => {
    if (!name.trim()) return false;
    if (emailError) return false;
    if (!password || passwordStrength === "Weak") return false;
    return true;
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem("role", role);
      if (role.toLowerCase() === "buyer") {
        navigate("/buyer-dashboard");
      } else {
        navigate("/seller-dashboard");
      }
    }
  };

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white shadow-2xl rounded-lg flex flex-col md:flex-row overflow-hidden w-full max-w-4xl">
        
        {/* Left Side */}
        <div className="md:w-1/2 bg-gradient-to-b from-blue-600 to-purple-600 p-8 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome to BitzMatch 🚀</h1>
          <p className="text-lg mb-6">
            Connect buyers and sellers worldwide. Join now and grow your business.
          </p>
          <img
src="https://illustrations.popsy.co/blue/online-shopping.svg"
            alt="Signup Illustration"
            className="w-full max-w-xs mx-auto"
          />
        </div>
 
        {/* Right Side */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Create Your Account
          </h2>
 
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
            </select>
 
            {/* Name */}
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
 
            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validateEmail(e.target.value);
                }}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
            </div>
 
            {/* Password */}
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  checkPasswordStrength(e.target.value);
                }}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {password && (
                <p
                  className={`mt-1 text-sm font-semibold ${
                    passwordStrength === "Weak"
                      ? "text-red-500"
                      : passwordStrength === "Medium"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  Password Strength: {passwordStrength}
                </p>
              )}
            </div>
 
            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg text-lg font-semibold hover:opacity-90 transition"
            >
              Sign Up
            </button>
          </form>
 
          <p className="mt-6 text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <a href="/login" className="text-blue-500 hover:underline">
              LogIn
            </a>
          </p>
   {/* Back Button */}
      <div className="mt-10">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          <BackButton />
        </button>
      </div>
          <footer className="mt-8 text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} BitzMatch. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
