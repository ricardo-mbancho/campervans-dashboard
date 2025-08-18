import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { Booking, BookingState } from './booking.models';

const initialState: BookingState = {
  booking: null,
  loading: false,
  error: null,
};

// Async thunk for fetching a booking
export const fetchBooking = createAsyncThunk<
  Booking,
  { stationId: string; bookingId: string },
  { rejectValue: string }
>(
  'booking/fetchBooking',
  async ({ stationId, bookingId }, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `${process.env.REACT_APP_BACKEND}/stations/${stationId}/bookings/${bookingId}`
      );
      if (!res.ok) throw new Error('Failed to fetch booking');
      const data: Booking = await res.json();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    clearBooking(state) {
      state.booking = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooking.fulfilled, (state, action: PayloadAction<Booking>) => {
        state.loading = false;
        state.booking = action.payload;
      })
      .addCase(fetchBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch booking';
      });
  },
});

export const { clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
