import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyTickets = ({ user }) => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:5000/api/tickets/user/${user.uid}`)
        .then(res => setTickets(res.data));
    }
  }, [user]);

  return (
    <div>
      <h2>My Tickets</h2>
      {tickets.length === 0 ? <p>No tickets yet.</p> : tickets.map(ticket => (
        <div key={ticket.id} style={{ display: 'flex', border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', background: '#fff' }}>
          <div style={{ flex: 1 }}>
            <h4>Event ID: {ticket.eventId}</h4>
            <p>Status: <span style={{ color: 'green', fontWeight: 'bold' }}>{ticket.status}</span></p>
          </div>
          <div>
            <img src={ticket.qrCode} alt="Ticket QR" style={{ width: '100px', height: '100px' }} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyTickets; 