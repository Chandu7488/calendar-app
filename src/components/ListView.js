import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

function ListView({ events }) {
  const days = eachDayOfInterval({
    start: startOfMonth(new Date()),
    end: endOfMonth(new Date())
  });

  return (
    <div className="list-view">
      {days.map((day, index) => {
        const dayEvents = events.filter(
          (event) => event.date === format(day, 'yyyy-MM-dd')
        );
        return (
          <div key={index} className="list-day">
            <strong>{format(day, 'yyyy-MM-dd')}</strong>
            {dayEvents.length > 0 ? (
              <ul>
                {dayEvents.map((event, idx) => (
                  <li key={idx}>{event.title}</li>
                ))}
              </ul>
            ) : (
              <span> No events </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ListView;
