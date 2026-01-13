import { createSlice } from "@reduxjs/toolkit";
import { fetchBids, createBid, hireBid } from "./bidActions.js";

const initialState = {
    bids: [],
    loading: false,
    error: null
};

const bidSlice = createSlice({
    name: "bids",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBids.pending, (state) => { state.loading = true })
            .addCase(fetchBids.fulfilled, (state, action) => { state.loading = false; state.bids = action.payload })
            .addCase(fetchBids.rejected, (state, action) => { state.loading = false; state.error = action.payload })
            .addCase(createBid.fulfilled, (state, action) => { state.bids.push(action.payload) })
            .addCase(hireBid.fulfilled, (state, action) => {
                state.bids = state.bids.map(b => b._id === action.payload.bidId ? { ...b, status: "hired" } : { ...b, status: "rejected" });
            });
    }
});

export default bidSlice.reducer;
