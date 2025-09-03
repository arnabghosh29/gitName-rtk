import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchUser = createAsyncThunk(
    "github/fetchUser",
    async (username, { rejectWithValue }) => {
        try {
            const res = await axios.get(`https://api.github.com/users/${username}`);
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "User not found");
        }
    }
);


export const fetchCategory = createAsyncThunk(
    "github/fetchCategory",
    async ({ username, category }, { rejectWithValue }) => {
        try {
            const res = await axios.get(
                `https://api.github.com/users/${username}/${category}`
            );
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch data");
        }
    }
);

const Slice = createSlice({
    name: "github",
    initialState: {
        user: null,
        categoryData: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        //  [createuser.rejected]: (state, action) => {
        //             state.loading = false
        //             state.users = action.payload
        //         },
        builder
            // User fetch
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.user = null;
            })
            // Category fetch
            .addCase(fetchCategory.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.categoryData = action.payload;
            })
            .addCase(fetchCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.categoryData = [];
            });
    },
});

export default Slice.reducer;
