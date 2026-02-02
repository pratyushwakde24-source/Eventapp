import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { auth, signInWithGoogle } from './config/firebase';


import Navbar from './components/Navbar';
import QRCodeDisplay from './components/QRCodeDisplay';
import CreateEvent from './pages/CreateEvent';

function App() {
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [view, setView] = useState('events');

  useEffect(() => {
    auth.onAuthStateChanged(setUser);
    axios.get('http://localhost:5000/api/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  const fetchTickets = async () => {
    if (user) {
        const res = await axios.get(`http://localhost:5000/api/tickets/user/${user.uid}`);
        setTickets(res.data);
        setView('tickets');
    }
  };

  const createTestEvent = async () => {
    try {
      await axios.post('http://localhost:5000/api/events', {
          title: "Startup Summit 2026",
          date: "2026-08-15",
          location: "Convention Center",
          price: 1500
      });
      alert("Event Created! Reloading...");
      window.location.reload();
    } catch (error) {
      console.error('Failed to create event:', error);
      alert('Failed to create event: ' + (error.response?.data?.error || error.message));
    }
  };

  const bookTicket = async (eventId) => {
    if (!user) return alert('Please Login first!');
    try {
        await axios.post('http://localhost:5000/api/tickets/book', { eventId, userId: user.uid });
        alert('Ticket Booked! Check "My Tickets".');
    } catch (e) { console.error(e); }
  };

  const refreshEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/events');
      setEvents(res.data);
      setView('events');
    } catch (error) {
      console.error('Failed to refresh events:', error);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial', maxWidth: '900px', margin: '0 auto' }}>
      
      
      <Navbar 
        user={user} 
        setView={setView} 
        fetchTickets={fetchTickets} 
        signInWithGoogle={signInWithGoogle} 
      />

      {view === 'events' && (
        <div>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <h2>Upcoming Events</h2>
              <div style={{display:'flex', gap:'10px'}}>
                <button onClick={() => setView('create')} style={{padding:'8px', cursor:'pointer', background:'#28a745', color:'white', border:'none', borderRadius:'4px'}}>+ Create Event</button>
                <button onClick={createTestEvent} style={{padding:'8px', cursor:'pointer'}}>+ Create Test Event</button>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 20 }}>
              {events.map(ev => (
                  <div key={ev.id} style={{ border: '1px solid #e0e0e0', padding: 20, borderRadius: 10, boxShadow:'0 4px 6px rgba(0,0,0,0.05)' }}>
                      <h3 style={{marginTop:0}}>{ev.title}</h3>
                      <p>📅 {ev.date}</p>
                      <p>📍 {ev.location}</p>
                      <h4 style={{color:'#007bff'}}>₹{ev.price}</h4>
                      <button 
                        onClick={() => bookTicket(ev.id)} 
                        style={{background:'#007bff', color:'white', border:'none', padding:'10px', width:'100%', cursor:'pointer', borderRadius:'6px', fontSize:'16px'}}>
                        Book Ticket
                      </button>
                  </div>
              ))}
            </div>
        </div>
      )}

      {view === 'tickets' && (
        <div>
            <h2>My Tickets</h2>
            {tickets.length === 0 && <p>No tickets found.</p>}

            
            {tickets.map(ticket => (
                <QRCodeDisplay key={ticket.id} ticket={ticket} />
            ))}
        </div>
      )}

      {view === 'create' && (
        <CreateEvent onEventCreated={refreshEvents} />
      )}
    </div>
  );
}

export default App;