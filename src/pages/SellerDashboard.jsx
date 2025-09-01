import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import BuyerList from "../component/BuyerList"; // <-- Import your component
 
export default function SellerDashboard() {
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");

 
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to Seller's Dashboard 👋
        </h1>
        <p className="text-gray-500 mb-6">
          Here’s your list of potential buyers:
        </p>
 
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <div className="flex items-center bg-white px-4 py-2 rounded-lg shadow w-full sm:w-1/2">
            <Search className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search buyers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none w-full"
            />
          </div>
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="bg-white px-4 py-2 rounded-lg shadow border-gray-200 outline-none"
          >
            <option value="">All Cities</option>
            {/* Optional: If you want dynamic cities, you can pass them as props to BuyerList */}
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
          </select>
        </div>
 
        {/* Buyer List Component */}
        <BuyerList search={search} cityFilter={cityFilter} />
 
        {/* Back Button */}
        <div className="mt-8">
          <button className="flex items-center text-indigo-600 hover:text-indigo-800 font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </button>
        </div>
      </div>
    </div>
  );
}