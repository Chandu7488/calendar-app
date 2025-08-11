import React, { useState } from 'react';
import CalendarGrid from './components/CalendarGrid';
import ListView from './components/ListView';
import ThemeToggle from './components/ThemeToggle';
import { getEvents, saveEvents } from './utils/storage';

function App() {
  const [view, setView] = useState('grid');
  const [events, setEvents] = useState(getEvents());
  const [theme, setTheme] = useState('light');

  const handleAddEvent = (event) => {
    const updatedEvents = [...events, event];
    setEvents(updatedEvents);
    saveEvents(updatedEvents);
  };

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Calendar App</h1>
        <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>
          Switch to {view === 'grid' ? 'List' : 'Grid'} View
        </button>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </header>

      {view === 'grid' ? (
        <CalendarGrid events={events} onAddEvent={handleAddEvent} />
      ) : (
        <ListView events={events} />
      )}
    </div>
  );
}

export default App;
