import React from 'react';

const Navbar = ({ user, setView, fetchTickets, signInWithGoogle }) => {
  return (
    <nav style={{ 
      marginBottom: 20, 
      paddingBottom: 10, 
      borderBottom: '1px solid #ccc', 
      display: 'flex', 
      alignItems: 'center', 
      gap: 15 
    }}>
      <h2 style={{ margin: 0, marginRight: 10, color: '#333' }}>EventBooker</h2>
      
      <button onClick={() => setView('events')} style={navButtonStyle}>
        Browse Events
      </button>
      
      {user && (
        <button onClick={fetchTickets} style={navButtonStyle}>
          My Tickets
        </button>
      )}

      <div style={{ marginLeft: 'auto' }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: 'green', fontWeight: 'bold' }}>Hi, {user.displayName}</span>
            <img 
              src={user.photoURL} 
              alt="Profile" 
              style={{ width: 30, height: 30, borderRadius: '50%' }} 
            />
          </div>
        ) : (
          <button 
            onClick={async () => {
              try {
                await signInWithGoogle();
              } catch (error) {
                console.error('Login failed:', error);
                alert('Login failed: ' + error.message);
              }
            }} 
            style={{ 
              background: 'black', 
              color: 'white', 
              padding: '8px 15px', 
              cursor: 'pointer', 
              border: 'none', 
              borderRadius: '4px' 
            }}
          >
            Login with Google
          </button>
        )}
      </div>
    </nav>
  );
};

// Simple style object for buttons
const navButtonStyle = {
  background: 'transparent',
  border: '1px solid #ccc',
  padding: '8px 12px',
  cursor: 'pointer',
  borderRadius: '4px',
  fontWeight: '500'
};

export default Navbar; 