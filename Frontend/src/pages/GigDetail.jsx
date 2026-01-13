import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBids, createBid, hireBid } from "../features/bids/bidActions.js";
import BidCard from "../components/BidCard.jsx";

const GigDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { bids } = useSelector(state => state.bids);
    const { user } = useSelector(state => state.auth);
    const [message, setMessage] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        dispatch(fetchBids(id));
    }, [id]);

    const handleBid = () => {
        dispatch(createBid({ gigId: id, message, price }));
        setMessage(""); setPrice("");
    };

    const handleHire = (bidId) => {
        dispatch(hireBid({ bidId }));
    };

    const isClient = bids.some(b => b.clientId === user._id);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Bids</h1>
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Message"
                    className="p-2 border rounded mr-2"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price"
                    className="p-2 border rounded mr-2"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                />
                <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={handleBid}>Bid</button>
            </div>

            {bids.map(b => (
                <BidCard key={b._id} bid={b} onHire={handleHire} isClient={isClient} />
            ))}
        </div>
    );
};

export default GigDetail;
