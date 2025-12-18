import connectToDatabase from '../../../lib/mongodb.js';
import Booking from '../../../models/Booking.js';

export async function POST(request) {
  try {
    await connectToDatabase();
    const { movieName, name, email, phone, tickets, date, time } = await request.json();
    const newBooking = new Booking({
      movieName,
      name,
      email,
      phone,
      tickets,
      date,
      time,
    });
    await newBooking.save();
    return new Response(JSON.stringify({ message: 'Booking saved successfully' }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to save booking' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}