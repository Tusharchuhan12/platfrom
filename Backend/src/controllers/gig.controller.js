import Gig from "../models/Gig.js";

export const createGig = async (req, res) => {
    const gig = await Gig.create({ ...req.body, ownerId: req.user._id });
    res.json(gig);
};

export const getGigs = async (req, res) => {
    const { search } = req.query;
    const query = {
        status: "open",
        ...(search && { title: { $regex: search, $options: "i" } })
    };
    const gigs = await Gig.find(query).populate("ownerId", "name");
    res.json(gigs);
};
