import React from "react";
import { Link } from "react-router-dom";

const GigCard = ({ gig }) => {
    return (
        <div className="border rounded shadow p-4 hover:shadow-lg transition">
            <h2 className="font-bold text-lg">{gig.title}</h2>
            <p className="text-gray-700 mt-2">{gig.description}</p>
            <p className="text-sm text-gray-500 mt-1">Budget: ${gig.budget}</p>
            <Link to={`/gig/${gig._id}`} className="text-blue-600 mt-2 block">View Details</Link>
        </div>
    );
};

export default GigCard;
