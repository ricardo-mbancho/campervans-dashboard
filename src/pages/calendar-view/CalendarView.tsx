
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Calendar, Event as RBCEvent, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';

import { RootState, AppDispatch } from '../../state/store';
import { fetchBookings, clearBookings } from '../../state/feautures/bookings/bookingsSlice';

import { monthNames } from '../../utils/constants';
import { Station } from './CalendarView.models';
import { Booking } from '../../state/feautures/bookings/bookings.models';

import Autocomplete from '../../components/Autocomplete/Autocomplete';
import LoadingOverlay from '../../components/LoadingOverlay/LoadingOverlay';

import './CalendarView.scss';

const locales = { 'en-US': require('date-fns/locale/en-US') };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

const CalendarDashboardPage: React.FC = () => {
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const { bookings, loading, error } = useSelector((state: RootState) => state.bookings);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const bookingsFound = bookings.length;

  const handleBookingClick = useCallback((booking: Booking) => {
    navigate(`/stations/${booking.pickupReturnStationId}/bookings/${booking.id}`);
  }, [navigate]);

    // Navigation handlers
  const goToPreviousWeek = () => setCurrentDate(prev => new Date(prev.setDate(prev.getDate() - 7)));
  const goToNextWeek = () => setCurrentDate(prev => new Date(prev.setDate(prev.getDate() + 7)));
  const goToPreviousYear = () => setCurrentDate(prev => new Date(prev.setFullYear(prev.getFullYear() - 1)));
  const goToNextYear = () => setCurrentDate(prev => new Date(prev.setFullYear(prev.getFullYear() + 1)));

  // Memoize events so they only recompute when bookings change
  const events: RBCEvent[] = useMemo(() => {
    return bookings.flatMap((booking) => [
      {
        start: new Date(booking.startDate),
        end: new Date(booking.startDate),
        title: `Pickup: ${booking.customerName}`,
        pickupReturnStationId: booking.pickupReturnStationId,
        id: booking.id
      },
      {
        start: new Date(booking.endDate),
        end: new Date(booking.endDate),
        title: `Return: ${booking.customerName}`,
        pickupReturnStationId: booking.pickupReturnStationId,
        id: booking.id
      }
    ]);
  }, [bookings]);

  useEffect(() => {
    if (!selectedStation) {
      dispatch(clearBookings());
      return;
    }
    dispatch(fetchBookings(selectedStation.id));
  }, [selectedStation, dispatch]);

  return (
    <div className="calendar p-4">
      <h1 className="text-2xl font-bold mb-4">CamperVans Bookings</h1>
      <Autocomplete onSelect={setSelectedStation} />
      <LoadingOverlay loading={loading} />

      {!loading && bookings.length === 0 && (
        <p 
          className="text-2xl font-bold mb-4"
        > 
          No station selected please search to view bookings ...
        </p>
      )}
      {!loading && bookings.length > 0 && (
        <>
          {bookingsFound && (
            <h2 className="text-2xl font-bold mb-4">We found a total of {bookingsFound} bookings </h2>
          )}
          <div className="calendar__navigation flex gap-2 items-center mb-4">
            <button onClick={goToPreviousYear} className="btn">« Previous Year</button>
            <button onClick={goToPreviousWeek} className="btn">‹ Previous Week</button>
            <span className="mx-4 font-semibold text-lg">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <button onClick={goToNextWeek} className="btn">Next Week ›</button>
            <button onClick={goToNextYear} className="btn">Next Year »</button>
          </div>
          <div className="calendar__inner">
            <Calendar
              localizer={localizer}
              events={events}
              defaultView="week"
              views={['week']}
              startAccessor="start"
              endAccessor="end"
              date={currentDate}
              style={{ height: 600 }}
              onSelectEvent={(event: RBCEvent) => handleBookingClick(event as Booking)}
              toolbar={false}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CalendarDashboardPage;
