import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { Station, StationsState } from './stations.models';

const initialState: StationsState = {
  results: [],
  loading: false,
  error: null,
};

// Thunk to fetch stations by search query
export const fetchStations = createAsyncThunk(
  'stations/fetchStations',
  async (query: string, { rejectWithValue }) => {
    if (!query) return [];
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND}/stations?search=${query}`);
      if (!res.ok) throw new Error('Failed to fetch stations');
      const data: Station[] = await res.json();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const stationsSlice = createSlice({
  name: 'stations',
  initialState,
  reducers: {
    clearStations(state) {
      state.results = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStations.fulfilled, (state, action: PayloadAction<Station[]>) => {
        state.results = action.payload;
        state.loading = false;
      })
      .addCase(fetchStations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearStations } = stationsSlice.actions;
export default stationsSlice.reducer;
