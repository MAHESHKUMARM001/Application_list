import { configureStore } from "@reduxjs/toolkit";
import cardsReducer from "../features/CardSlice";

const store = configureStore({
    reducer: {
        cards: cardsReducer,
    },
});

export default store;

