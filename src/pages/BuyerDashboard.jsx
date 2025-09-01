import { useNavigate } from "react-router-dom";
 
export default function BuyerDashboard() {
  const navigate = useNavigate();
 
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Welcome Buyer! 👋</h1>
        <p className="text-gray-600">
          Make informed decisions with quick insights & tools.
        </p>
      </header>
 
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-sm text-gray-500">Active Sellers</p>
          <h2 className="text-2xl font-semibold text-blue-600">125</h2>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-sm text-gray-500">New Products</p>
          <h2 className="text-2xl font-semibold text-green-600">48</h2>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-sm text-gray-500">Pending Inquiries</p>
          <h2 className="text-2xl font-semibold text-yellow-600">6</h2>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <p className="text-sm text-gray-500">Offers & Discounts</p>
          <h2 className="text-2xl font-semibold text-red-600">12</h2>
        </div>
      </div>
 
      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
          onClick={() => navigate("/search-sellers")}
        >
          <h3 className="text-lg font-semibold mb-2">🔍 Search Sellers</h3>
          <p className="text-gray-600 text-sm">
            Find sellers based on your needs and preferences.
          </p>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
          onClick={() => navigate("/products")}
        >
          <h3 className="text-lg font-semibold mb-2">🛒 Browse Products</h3>
          <p className="text-gray-600 text-sm">
            Explore the latest listings and deals.
          </p>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
          onClick={() => navigate("/my-inquiries")}
        >
          <h3 className="text-lg font-semibold mb-2">📩 My Inquiries</h3>
          <p className="text-gray-600 text-sm">
            Track and manage your ongoing communications.
          </p>
        </div>
        <div
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
          onClick={() => navigate("/recommendations")}
        >
          <h3 className="text-lg font-semibold mb-2">🤖 AI Recommendations</h3>
          <p className="text-gray-600 text-sm">
            See top matches based on your buying history.
          </p>
        </div>
      </div>
 
      {/* Back Button */}
      <div className="mt-10">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          ⬅ Back to Home
        </button>
      </div>
    </div>
  );
}