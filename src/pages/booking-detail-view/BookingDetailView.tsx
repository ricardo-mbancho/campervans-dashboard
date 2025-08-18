import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { fetchBooking, clearBooking } from '../../state/feautures/booking/bookingSlice';
import { RootState, AppDispatch } from '../../state/store';

const BookingDetailPage: React.FC = () => {
  const { stationId, bookingId } = useParams<{ stationId: string; bookingId: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { booking, loading, error } = useSelector((state: RootState) => state.booking);

  useEffect(() => {
    if (!stationId || !bookingId) return;
    dispatch(fetchBooking({ stationId, bookingId }));

    return () => {
      dispatch(clearBooking());
    };
  }, [stationId, bookingId, dispatch]);
  
  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-red-500 text-center">{error}</div>;
  if (!booking) return <div className="p-4 text-center">Booking not found</div>;

  const startDateStr = booking.startDate.slice(0, 10); 
  const endDateStr = booking.endDate.slice(0, 10);     

  // Convert to Date objects
  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  // Calculate difference in milliseconds
  const diffTime = endDate.getTime() - startDate.getTime();

  // Convert milliseconds to days
  const duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="max-w-xl mx-auto mt-8 p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
      <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-6">
        Booking Details
      </h2>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-3 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">Customer Name:</span>
        <span className="text-gray-900 font-semibold">{booking.customerName}</span>
      </div>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-3 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">Start Date:</span>
        <span className="text-gray-900 font-semibold">{booking.startDate.slice(0, 10)}</span>
      </div>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-3 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">End Date:</span>
        <span className="text-gray-900 font-semibold">{booking.endDate.slice(0, 10)}</span>
      </div>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-3 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">Duration:</span>
        <span className="text-gray-900 font-semibold">{duration} days</span>
      </div>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-6 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">Pickup Station:</span>
        <span className="text-gray-900 font-semibold">{booking.pickupStation}</span>
      </div>
      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-6 shadow-sm hover:shadow-md transition">
        <span className="text-gray-500 font-medium">Return Station:</span>
        <span className="text-gray-900 font-semibold">{booking.returnStation}</span>
      </div>
      <button
        onClick={() => navigate(-1)}
        className="w-full py-3 btn text-white font-semibold rounded-xl shadow-lg  hover:shadow-xl transition"
      >
        Back to Calendar
      </button>
    </div>
  );
};

export default BookingDetailPage;
