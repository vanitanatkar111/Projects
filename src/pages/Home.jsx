// // src/pages/Home.jsx
// import { Link, useNavigate } from "react-router-dom";
 
// export default function Home() {
//   const navigate = useNavigate();
 
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center bg-gray-800  text-white px-6 py-4">
//         {/* Logo */}
//         <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
//          <div className="w-10 h-10 rounded-full bg-teal-400 flex items-center justify-center text-white font-bold">BM</div>
//           <span className="text-lg font-bold">BitzMatch</span>
//         </div>
 
//         {/* Menu Links */}
//         <div className="flex gap-6">
//           <Link to="/" className="hover:underline">
//             Home
//           </Link>
//           <Link to="/profile" className="hover:underline">
//             Profile
//           </Link>
//           <Link to="/about" className="hover:underline">
//            About
//           </Link>
//           <Link to="/settings" className="hover:underline">
//             Settings
//           </Link>
//         </div>
 
//         {/* Auth Buttons */}
//         <div className="flex gap-3">
//           <button
//             onClick={() => navigate("/signin")}
//             className="border border-white px-4 py-1 rounded hover:bg-gray-500"
//           >
//             Register
//           </button>
//           <button
//             onClick={() => navigate("/login")}
//             className="border border-white px-4 py-1 rounded hover:bg-gray-500"
//           >
//             Login
//           </button>
//         </div>
//       </nav>
 
//       {/* Hero Section */}
//       <main className="flex flex-col items-center justify-center flex-grow bg-gray-50 text-center px-6">
//         <img
//           src="/logo192.png" // Replace with actual BitzMatch logo
//           alt="BitzMatch"
//           className="w-20 h-20 mb-4"
//         />
//         <h1 className="text-3xl font-bold text-gray-800">
//           BitzMatch – Connecting Buyers & Sellers
//         </h1>
//         <p className="text-lg text-gray-600 mt-2">
//           The easiest way to grow your business network and close deals faster.
//         </p>
//         <button
//           onClick={() => navigate("/signin")}
//           className="mt-6 bg-gray-800  text-white px-6 py-2 rounded-lg hover:bg-gray-500"
//         >
//           Register Now
//         </button>
//       </main>
 
//       {/* Footer */}
//       <footer className="bg-gray-800 text-gray-300 py-6 px-6">
//         <div className="flex flex-col md:flex-row justify-between items-center">
//           {/* Links */}
//           <div className="flex gap-6 mb-4 md:mb-0">
//             <Link to="/contact" className="hover:underline">
//               Contact
//             </Link>
//             <Link to="/career" className="hover:underline">
//               Career
//             </Link>
//             <Link to="/help" className="hover:underline">
//               Help
//             </Link>
//           </div>
 
//           {/* Copyright */}
//           <p className="text-sm">
//             &copy; {new Date().getFullYear()} BitzMatch. All rights reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }





//**Second Part */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
 
export default function Home() {
  const navigate = useNavigate();
  const [visibleSections, setVisibleSections] = useState({});
 
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".fade-section");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
if (rect.top < window.innerHeight - 100) {
          setVisibleSections((prev) => ({
            ...prev,
[section.id]: true,
          }));
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on load
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white flex flex-col items-center justify-center text-center px-4 relative">
        <div className="absolute inset-0 bg-black/20"></div>
 
        <div className="relative z-10 max-w-3xl fade-section" id="hero" style={{
          opacity: visibleSections["hero"] ? 1 : 0,
          transform: visibleSections["hero"] ? "translateY(0)" : "translateY(50px)",
          transition: "all 1s ease"
        }}>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            BitzMatch – Connecting <span className="text-yellow-300">Buyers</span> &{" "}
            <span className="text-green-300">Sellers</span>
          </h1>
          <p className="text-lg md:text-xl mb-6 text-gray-200">
            The easiest way to grow your business network and close deals faster — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/signin")}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-lg transition"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/login")}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-semibold shadow-lg border border-white/40 transition"
            >
              Login
            </button>
          </div>
        </div>
      </section>
 
      {/* Features Section */}
      <section className="py-16 bg-gray-50 text-gray-800 fade-section" id="features" style={{
        opacity: visibleSections["features"] ? 1 : 0,
        transform: visibleSections["features"] ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s ease"
      }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose <span className="text-blue-600">BitzMatch</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                Instantly connect with buyers or sellers that match your exact needs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold mb-2">Secure Deals</h3>
              <p className="text-gray-600">
                Your data and transactions are protected with enterprise-grade security.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold mb-2">Fast Networking</h3>
              <p className="text-gray-600">
                Build valuable relationships and close deals faster than ever.
              </p>
            </div>
          </div>
        </div>
      </section>
 
      {/* Call to Action */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-12 text-center fade-section" id="cta" style={{
        opacity: visibleSections["cta"] ? 1 : 0,
        transform: visibleSections["cta"] ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s ease"
      }}>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Ready to grow your business?
        </h2>
        <button
          onClick={() => navigate("/signin")}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold shadow-lg transition"
        >
          Join BitzMatch Today
        </button>
      </section>
 
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">AboutUs</a>
            <a href="#" className="hover:text-white">Help</a>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} BitzMatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}