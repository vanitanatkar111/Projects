
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa"; // install react-icons if not already
 

 
export default function BackButton() {
  const navigate = useNavigate();
 
  const goHome = () => {
    // Optional: Clear role or session if you don't want auto-redirect
    localStorage.removeItem("role");
    navigate("/", { replace: true });
  };
 
  return (
    <button
      onClick={goHome}
      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
    >
      <FaArrowLeft />
      Back
    </button>
  );
}