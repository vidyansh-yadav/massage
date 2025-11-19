import express from "express";
import { addBooking, getBookings, deleteBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/add", addBooking);
router.get("/", getBookings);
router.delete("/:id", deleteBooking);   // ⭐ NEW DELETE ROUTE

export default router;
