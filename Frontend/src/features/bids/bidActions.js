import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBids = createAsyncThunk("bids/fetchBids", async (gigId, thunkAPI) => {
    try {
        const res = await axios.get(`http://localhost:5000/api/bids/${gigId}`, { withCredentials: true });
        return res.data;
    } catch (err) { return thunkAPI.rejectWithValue(err.response.data.message); }
});

export const createBid = createAsyncThunk("bids/createBid", async (data, thunkAPI) => {
    try {
        const res = await axios.post(`http://localhost:5000/api/bids`, data, { withCredentials: true });
        return res.data;
    } catch (err) { return thunkAPI.rejectWithValue(err.response.data.message); }
});

export const hireBid = createAsyncThunk("bids/hireBid", async ({ bidId }, thunkAPI) => {
    try {
        const res = await axios.patch(`http://localhost:5000/api/bids/${bidId}/hire`, {}, { withCredentials: true });
        return { bidId };
    } catch (err) { return thunkAPI.rejectWithValue(err.response.data.message); }
});
