import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchGigs = createAsyncThunk("gigs/fetchGigs", async (search = "", thunkAPI) => {
    try {
        const res = await axios.get(`http://localhost:5000/api/gigs?search=${search}`, { withCredentials: true });
        return res.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response.data.message);
    }
});

export const createGig = createAsyncThunk("gigs/createGig", async (data, thunkAPI) => {
    try {
        const res = await axios.post(`http://localhost:5000/api/gigs`, data, { withCredentials: true });
        return res.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response.data.message);
    }
});
