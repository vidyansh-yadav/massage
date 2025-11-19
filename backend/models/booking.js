import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    serviceType: String,
    workerOrTeam: String,
    clientName: String,
    clientPhone: String,
    clientEmail: String,
    clientAddress: String,
    serviceDetails: String,
    bookedAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model("Booking", bookingSchema);
