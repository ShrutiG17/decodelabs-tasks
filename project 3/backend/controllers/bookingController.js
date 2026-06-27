const Booking = require("../models/Booking");


exports.createBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// READ
exports.getBookings = async (req, res) => {
    const bookings = await Booking.find();
    res.json(bookings);
};