export interface Booking {
  id: string;
  customerName: string;
  startDate: string;
  endDate: string;
  duration: number;
  stationName: string;
  pickupStation: string;
  returnStation: string;
}

export interface BookingState {
  booking: Booking | null;
  loading: boolean;
  error: string | null;
}

