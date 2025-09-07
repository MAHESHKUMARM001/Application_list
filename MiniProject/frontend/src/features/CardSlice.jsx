import { createSlice } from '@reduxjs/toolkit';
import allCards from '../data/Allcards';
import  projectDetails  from "../data/Detail";
import  Users  from "../data/Users";

const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cardList: allCards,
    details: projectDetails,
    users : Users
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const id = action.payload;
      const card = state.cardList.find((card) => card.id === id);
      if (card) {
        card.favorite = !card.favorite;
      }
    },
  },
});

export const { toggleFavorite } = cardsSlice.actions;
export default cardsSlice.reducer;
