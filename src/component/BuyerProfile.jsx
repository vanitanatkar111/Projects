import { CheckCircle, XCircle, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
 
export default function BuyerProfile() {
   const navigate = useNavigate();
  
  const buyer = {
    name: "Amit Sharma",
    city: "Pune",
    needs: "Bulk purchase of electronics",
    budget: "₹10,00,000",
    contact: "amit@example.com",
    history: "Purchased from 5 sellers in the last 6 months.",
    documents: ["GST Certificate", "Purchase Orders"],
image: "https://randomuser.me/api/portraits/men/11.jpg",
  };
 

   const handleDecision = (decision) => {
alert(`You have ${decision}ed ${buyer.name}`);
    navigate("/seller-dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 text-white flex flex-col items-center">
          <img
            src={buyer.image}
alt={buyer.name}
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
          /><h1 className="text-2xl font-bold mt-4">
{buyer.name}</h1>
          <p className="flex items-center mt-1 text-sm text-indigo-100">
{buyer.city}
          </p>
        </div>
 
        {/* Details */}
        <div className="p-6 space-y-4">
          <div>
            <p className="text-gray-500 font-semibold">Needs</p>
            <p className="text-gray-800">{buyer.needs}</p>
          </div>
 
          <div>
            <p className="text-gray-500 font-semibold">Budget</p>
            <p className="text-green-600 font-bold">{buyer.budget}</p>
          </div>
 
          <div>
            <p className="text-gray-500 font-semibold">Contact</p>
            <p className="text-blue-600">{buyer.contact}</p>
          </div>
 
          <div>
            <p className="text-gray-500 font-semibold">History</p>
            <p className="text-gray-800">{buyer.history}</p>
          </div>
 
          <div>
            <p className="text-gray-500 font-semibold">Documents</p>
            <ul className="list-disc ml-6 text-gray-800">
              {buyer.documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-500" /> {doc}
                </li>
              ))}
            </ul>
          </div>
        </div>
 
        {/* Actions */}
        <div className="flex justify-between px-6 pb-6">
          <button   onClick={() => navigate("/deal-page")} 
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full shadow-md transition">
            <CheckCircle className="w-5 h-5" /> Accept
          </button>
          <button  onClick={() => handleDecision("reject")} 
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full shadow-md transition">
            <XCircle className="w-5 h-5" /> Reject
          </button>
        </div>
      </div>
    </div>
  );
}