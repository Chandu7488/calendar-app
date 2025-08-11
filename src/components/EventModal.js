import React, { useState } from 'react';
import { format } from 'date-fns';

function EventModal({ date, onClose, onAddEvent }) {
  const [title, setTitle] = useState('');

  const handleSave = () => {
    if (!title.trim()) return;
    onAddEvent({ date: format(date, 'yyyy-MM-dd'), title });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Add Event for {format(date, 'yyyy-MM-dd')}</h3>
        <input
          type="text"
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose} className="close-btn">Close</button>
      </div>
    </div>
  );
}

export default EventModal;
