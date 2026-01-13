import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createGig } from "../features/gigs/gigActions.js";
import { useNavigate } from "react-router-dom";

const PostGig = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [budget, setBudget] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createGig({ title, description, budget }))
            .unwrap()
            .then(() => navigate("/"));
    };

    return (
        <div className="flex justify-center mt-10">
            <form className="bg-white p-6 rounded shadow w-96" onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold mb-4">Post a Gig</h2>
                <input
                    type="text"
                    placeholder="Title"
                    className="w-full p-2 border rounded mb-3"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Description"
                    className="w-full p-2 border rounded mb-3"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Budget"
                    className="w-full p-2 border rounded mb-3"
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                    required
                />
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                    Post Gig
                </button>
            </form>
        </div>
    );
};

export default PostGig;
