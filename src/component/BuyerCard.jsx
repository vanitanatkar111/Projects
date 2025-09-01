// Compact buyer info
import React from "react";
import { Link } from "react-router-dom";

export default function BuyerCard({ buyer }) {
  return (
    <>
      <div className="border rounded p-4 shadow hover:shadow-lg transition">
        <h3>{buyer.name}</h3>
        <p className="text-gray-600">{buyer.location}</p>
        <p className="text-sm mt-1">{buyer.needs}</p>
        <Link
          to={`/buyer/${buyer.id}`}
          className="text-blue-500 underline mt-2 block">
          View Profile
        </Link>
      </div>
    </>
  );
}
