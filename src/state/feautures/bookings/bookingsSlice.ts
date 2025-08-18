import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { Booking, BookingsState } from './bookings.models';

const initialState: BookingsState = {
  bookings: [],
  loading: false,
  error: null,
  loaded: false
};

// Fetch bookings for a station
export const fetchBookings = createAsyncThunk(
  'bookings/fetchBookings',
  async (stationId: string, { rejectWithValue }) => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND}/stations/${stationId}/bookings`);
      if (!res.ok) throw new Error('Failed to fetch bookings');
      const data: Booking[] = await res.json();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearBookings(state) {
      state.bookings = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action: PayloadAction<Booking[]>) => {
        state.bookings = action.payload;
        state.loading = false;
        state.loaded = true;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearBookings } = bookingsSlice.actions;
export default bookingsSlice.reducer;
