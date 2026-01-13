import { createSlice } from "@reduxjs/toolkit";
import { fetchGigs, createGig } from "./gigActions.js";

const initialState = {
    gigs: [],
    loading: false,
    error: null
};

const gigSlice = createSlice({
    name: "gigs",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchGigs.pending, (state) => { state.loading = true; state.error = null })
            .addCase(fetchGigs.fulfilled, (state, action) => { state.loading = false; state.gigs = action.payload })
            .addCase(fetchGigs.rejected, (state, action) => { state.loading = false; state.error = action.payload })
            .addCase(createGig.pending, (state) => { state.loading = true })
            .addCase(createGig.fulfilled, (state, action) => { state.loading = false; state.gigs.push(action.payload) })
            .addCase(createGig.rejected, (state, action) => { state.loading = false; state.error = action.payload })
    }
});

export default gigSlice.reducer;
