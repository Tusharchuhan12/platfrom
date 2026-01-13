import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchGigs } from "../features/gigs/gigActions.js";
import GigCard from "../components/GigCard.jsx";
import socket from "../socket/socket.js";

const Dashboard = () => {
    const dispatch = useDispatch();
    const { gigs, loading } = useSelector(state => state.gigs);
    const { user } = useSelector(state => state.auth);

    useEffect(() => {
        dispatch(fetchGigs());

        if (user) {
            socket.emit("join", user._id);

            const handleHired = (data) => {
                alert(`🎉 ${data.message}`);
            };
            socket.on("hired", handleHired);

            return () => socket.off("hired", handleHired);
        }
    }, [user]);

    if (loading) return <p className="p-6">Loading gigs...</p>;
    if (!gigs || gigs.length === 0) return <p className="p-6">No gigs available.</p>;

    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {gigs.map(g => <GigCard key={g._id} gig={g} />)}
        </div>
    );
};

export default Dashboard;
