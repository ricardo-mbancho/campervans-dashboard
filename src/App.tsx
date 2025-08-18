import React, { FC } from 'react';
import { Route, Routes } from 'react-router';

import CalendarPage from './pages/calendar-view/CalendarView';
import BookingDetailView from './pages/booking-detail-view/BookingDetailView';

const App: FC = () => {

  return (
    <div className="container mx-auto">
      <Routes>
        <Route 
          index 
          element={<CalendarPage />} 
        />
        <Route 
          path="stations/:stationId/bookings/:bookingId" 
          element={<BookingDetailView />} 
        />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </div>
  );
}

export default App;
