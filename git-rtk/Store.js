// store.js
import { configureStore } from "@reduxjs/toolkit";
import githubReducer from "./Slice";

export const store = configureStore({
    reducer: {
        github: githubReducer,
    },
});
