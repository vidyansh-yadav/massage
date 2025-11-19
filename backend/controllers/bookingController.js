import Booking from "../models/booking.js"; 

export const addBooking = async (req, res) => {
    try {
        const newBooking = new Booking({
            ...req.body,
            bookedAt: new Date()
        });

        const data = await newBooking.save();
        res.status(201).json(data);

    } catch (error) {
        res.status(400).json({ message: "Failed to add booking", error: error.message });
    }
};

export const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ bookedAt: -1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch bookings", error: error.message });
    }
};

export const deleteBooking = async (req, res) => {
    try {
        const result = await Booking.findByIdAndDelete(req.params.id);
        
        if (!result) {
            return res.status(404).json({ message: "Booking not found" });
        }
        
        res.status(200).json({ message: "Booking deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete booking", error: error.message });
    }
};
