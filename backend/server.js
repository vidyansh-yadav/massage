// server.js (यह सुनिश्चित करता है कि केवल ES Module सिंटैक्स का उपयोग हो)

import express from 'express'; // <-- FIX for require is not defined
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/db.js';
// Routes
import serviceRoutes from "./routes/serviceRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";



dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000; 

connectDB(); 

app.use(cors());
app.use(express.json());

app.use('/api/admin', adminRoutes);
app.use('/api/booking', bookingRoutes); 
app.use('/api/service', serviceRoutes); 
app.use('/api/team', teamRoutes); 

app.get('/', (req, res) => {
    res.send('HelpInHealth API Running Successfully!');
});

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});