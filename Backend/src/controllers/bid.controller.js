import Bid from "../models/Bid.js";
import Gig from "../models/Gig.js";
import mongoose from "mongoose";

export const createBid = async (req, res) => {
    const bid = await Bid.create({
        ...req.body,
        freelancerId: req.user._id
    });
    res.json(bid);
};

export const getBidsByGig = async (req, res) => {
    const gig = await Gig.findById(req.params.gigId);
    if (!gig.ownerId.equals(req.user._id))
        return res.status(403).json({ message: "Not allowed" });

    const bids = await Bid.find({ gigId: req.params.gigId })
        .populate("freelancerId", "name email");
    res.json(bids);
};

export const hireBid = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const bid = await Bid.findById(req.params.bidId).session(session);
        const gig = await Gig.findById(bid.gigId).session(session);

        if (gig.status === "assigned")
            throw new Error("Already assigned");

        gig.status = "assigned";
        await gig.save({ session });

        bid.status = "hired";
        await bid.save({ session });

        await Bid.updateMany(
            { gigId: gig._id, _id: { $ne: bid._id } },
            { status: "rejected" },
            { session }
        );

        await session.commitTransaction();
        res.json({ message: "Freelancer hired" });
    } catch (err) {
        await session.abortTransaction();
        res.status(400).json({ error: err.message });
    } finally {
        session.endSession();
    }
};
