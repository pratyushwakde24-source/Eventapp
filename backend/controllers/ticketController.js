const {db} = require('../config/db');
const QRCode = require('qrcode');
exports.bookTicket = async (req, res) => {
    try {
        const { eventId, userId,userEmail } = req.body;
        const ticketRef = db.collection('tickets').doc();
        const ticketId = ticketRef.id;

        const qrData = JSON.stringify({ ticketId, eventId, userId });
        const qrcodeImage = await QRCode.toDataURL(qrData); 

        await ticketRef.set({  
            eventId ,
             userId, 
             qrCode: qrcodeImage, 
              status: 'booked',
            createdAt: new Date().toISOString() 
        }); 
        res.status(201).json({ ticketId, qrCode: qrcodeImage });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.getUserTickets = async (req, res) => {
    try {
        const userId = req.params.userId;
        const snapshot = await db.collection('tickets').where('userId', '==', userId).get();
        const tickets = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
