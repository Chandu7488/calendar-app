import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import EventModal from './EventModal';

function CalendarGrid({ events, onAddEvent }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const days = eachDayOfInterval({
    start: startOfMonth(new Date()),
    end: endOfMonth(new Date())
  });

  return (
    <div className="calendar-grid">
      {days.map((day, index) => (
        <div
          key={index}
          className="day-cell"
          onClick={() => setSelectedDate(day)}
        >
          <div className="date-label">{format(day, 'd')}</div>
          {events
            .filter((event) => event.date === format(day, 'yyyy-MM-dd'))
            .map((event, idx) => (
              <div key={idx} className="event">
                {event.title}
              </div>
            ))}
        </div>
      ))}

      {selectedDate && (
        <EventModal
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          onAddEvent={onAddEvent}
        />
      )}
    </div>
  );
}

export default CalendarGrid;
