import React, { useState } from 'react';
import axios from 'axios';

const CreateEvent = ({ onEventCreated }) => {
  const [form, setForm] = useState({ title: '', date: '', location: '', price: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/events', form);
      alert('Event Created Successfully!');
      setForm({ title: '', date: '', location: '', price: '' });
      if (onEventCreated) onEventCreated();
    } catch (error) {
      alert('Failed to create event: ' + (error.response?.data?.error || error.message));
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Create New Event</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Event Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required style={{ padding: '8px' }} />
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required style={{ padding: '8px' }} />
        <input placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} required style={{ padding: '8px' }} />
        <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required style={{ padding: '8px' }} />
        <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none' }}>Create Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;