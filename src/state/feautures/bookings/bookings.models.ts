export interface Booking {
  id: string;
  customerName: string;
  startDate: string;
  endDate: string;
  stationId?: string;
  pickupReturnStationId?: number;
  pickupStation?: string;
  returnStation?: string;
}

export interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  loaded: boolean;
}
