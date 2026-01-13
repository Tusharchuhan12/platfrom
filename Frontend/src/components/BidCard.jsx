import React from "react";

const BidCard = ({ bid, onHire, isClient }) => {
    return (
        <div className="border rounded shadow p-3 mb-2">
            <p><strong>Freelancer:</strong> {bid.freelancerName}</p>
            <p><strong>Message:</strong> {bid.message}</p>
            <p><strong>Price:</strong> ${bid.price}</p>
            <p><strong>Status:</strong> {bid.status}</p>
            {isClient && bid.status === "pending" && (
                <button
                    className="bg-green-500 text-white px-3 py-1 rounded mt-2"
                    onClick={() => onHire(bid._id)}
                >
                    Hire
                </button>
            )}
        </div>
    );
};

export default BidCard;
