import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  movieName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  tickets: { type: Number, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
});

const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);

export default Booking;