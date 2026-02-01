const {db} = require('../config/db');

exports.createEvent = async (req, res) => {
    try{
        const { title, date, location, price } = req.body;
        const eventRef = await db.collection('events').add({
            title, date, location, price,
            booked: 0
        });
        res.status(201).json({ id: eventRef.id, message: 'Event created' });
    } catch(error) {
    res.status(500).json({error: error.message});
    }
};
exports.getallEvents = async (req, res) => { 
    try{
        const snapshot = await db.collection('events').get();
        const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).json(events);
    } catch(error) { 
    res.status(500).json({error: error.message});

    }
}