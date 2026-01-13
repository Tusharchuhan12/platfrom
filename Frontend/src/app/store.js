import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import gigReducer from "../features/gigs/gigSlice.js";
import bidReducer from "../features/bids/bidSlice.js";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        gigs: gigReducer,
        bids: bidReducer
    }
});
