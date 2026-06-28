import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Place } from '../../types/places';
import { placesData } from '../../data/mockPlaces';

interface PlacesState {
  allPlaces: Place[];
  todoList: string[]; 
  loading: boolean;
  error: string | null;
}

const initialState: PlacesState = {
  allPlaces: placesData, 
  todoList: [],
  loading: false,
  error: null,
};

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    addPlaceToTodo: (state, action: PayloadAction<string>) => {
      const placeId = action.payload;
      if (!state.todoList.includes(placeId)) {
        state.todoList.push(placeId);
      }
    },
    removePlaceFromTodo: (state, action: PayloadAction<string>) => {
      state.todoList = state.todoList.filter(id => id !== action.payload);
    },
  },
});

export const { addPlaceToTodo, removePlaceFromTodo } = placesSlice.actions;

export default placesSlice.reducer;