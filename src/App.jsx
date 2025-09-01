
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BuyerDashboard from "./pages/BuyerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import BuyerProfile from "./component/BuyerProfile";
import Home from "./pages/Home"
import OnboardingQues from "./pages/OnboardingQues"
import DealPage from "./component/DealPage"


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/buyer/:id" element={<BuyerProfile />} />
        <Route path="/onboarding-ques" element={<OnboardingQues />} />
        <Route path="/deal-page" element={<DealPage />} />
      </Routes>
    </Router>
  );
}