import React from 'react';

const QRCodeDisplay = ({ ticket }) => {
  return (
    <div style={{ 
      border: '2px solid #28a745', 
      padding: 15, 
      margin: '10px 0', 
      display: 'flex', 
      alignItems: 'center', 
      borderRadius: 8, 
      background: '#f9fff9',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    }}>
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>Ticket ID: {ticket.id}</h4>
        <p style={{ margin: '5px 0', color: '#555' }}>Event ID: <small>{ticket.eventId}</small></p>
        <p style={{ color: '#28a745', fontWeight: 'bold', margin: '5px 0' }}>✅ Status: Confirmed</p>
      </div>
      
      <div style={{ textAlign: 'center', marginLeft: 20 }}>
        <img 
          src={ticket.qrCode} 
          alt="Ticket QR Code" 
          style={{ width: '100px', height: '100px', border: '1px solid #ddd', padding: 5, background: 'white' }} 
        />
        <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>Scan at entry</p>
      </div>
    </div>
  );
};

export default QRCodeDisplay;