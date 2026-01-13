import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk("auth/loginUser", async (data, thunkAPI) => {
    try {
        const res = await axios.post("http://localhost:5000/api/auth/login", data, { withCredentials: true });
        return res.data.user;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response.data.message);
    }
});

export const registerUser = createAsyncThunk("auth/registerUser", async (data, thunkAPI) => {
    try {
        const res = await axios.post("http://localhost:5000/api/auth/register", data, { withCredentials: true });
        return res.data.user;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response.data.message);
    }
});
