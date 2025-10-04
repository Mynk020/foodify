import React from "react";
import { Link } from "react-router-dom";

export default function RestCard({ rest }) {
  return (
    <div className="p-4 border rounded-lg shadow hover:shadow-lg transition-all">
      <img src={rest.image} alt={rest.name} className="w-full h-48 object-cover rounded" />

      <div className="mt-2">
        <h2 className="text-xl font-semibold">{rest.name}</h2>
        <p className="text-gray-600">{rest.description}</p>
        <p className="text-sm text-gray-500">Rating: {rest.rating}</p>

        <Link
          to={`/city/delhi/${rest.id}`}
          className="inline-block mt-2 text-blue-600 hover:underline"
        >
          View Menu →
        </Link>
      </div>
    </div>
  );
}
