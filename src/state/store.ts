import { configureStore } from '@reduxjs/toolkit';

import stationsReducer from '../state/feautures/stations/stationsSlice';
import bookingsReducer from '../state/feautures/bookings/bookingsSlice';
import bookingReducer from '../state/feautures/booking/bookingSlice';

export const store = configureStore({
  reducer: {
    stations: stationsReducer,
    bookings: bookingsReducer, 
    booking: bookingReducer
  },
});

// Types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
