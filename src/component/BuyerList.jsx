// List of buyer cards for seller

import BuyerCard from "./BuyerCard";

export default function BuyerList() {
  const buyers = [
    {
      id: 1,
      name: "Amit Sharma",
      location: "Pune",
      needs: "Bulk purchase of electronics",
    },
    {
      id: 2,
      name: "Priya Mehta",
      location: "Mumbai",
      needs: "Wholesale clothing order",
    },
    {
      id: 3,
      name: "Rajesh Kumar",
      location: "Delhi",
      needs: "Organic food supplier",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Potential Buyers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {buyers.map((buyer) => (
          <BuyerCard key={buyer.id} buyer={buyer} />
        ))}
      </div>
    </div>
  );
}
