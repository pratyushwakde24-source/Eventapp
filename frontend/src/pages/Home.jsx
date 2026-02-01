import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = ({ user }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Fetch events from our Node.js backend
    axios.get('http://localhost:5000/api/events').then(res => setEvents(res.data));
  }, []);

  const handleBook = async (eventId) => {
    if (!user) return alert('Please login to book a ticket!');
    
    try {
      await axios.post('http://localhost:5000/api/tickets/book', {
        eventId,
        userId: user.uid,
        userEmail: user.email
      });
      alert('Ticket Booked! Check "My Tickets" tab.');
    } catch (error) {
      console.error(error);
      alert('Booking Failed');
    }
  };

  return (
    <div>
      <h2>Upcoming Events</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {events.map(event => (
          <div key={event.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <h3>{event.title}</h3>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Loc:</strong> {event.location}</p>
            <p><strong>Price:</strong> ${event.price}</p>
            <button onClick={() => handleBook(event.id)} style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
              Book Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;