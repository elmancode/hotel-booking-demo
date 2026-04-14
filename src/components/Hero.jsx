import { useState } from "react";

export default function Hero() {
  const [booking, setBooking] = useState({
    checkIn: "",
    checkOut: "",
    guests: "1",
  });

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const element = document.querySelector(".booking");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="hero">
      <h1>Hotel Alpen</h1>
      <p>Book your perfect stay easily</p>

      <form className="hero-booking" onSubmit={handleBookingSubmit}>
        <div className="booking-input-group">
          <div className="booking-input">
            <label htmlFor="checkIn">Check In</label>
            <input
              id="checkIn"
              type="date"
              name="checkIn"
              value={booking.checkIn}
              onChange={handleBookingChange}
              required
            />
          </div>
          <div className="booking-input">
            <label htmlFor="checkOut">Check Out</label>
            <input
              id="checkOut"
              type="date"
              name="checkOut"
              value={booking.checkOut}
              onChange={handleBookingChange}
              required
            />
          </div>
          <div className="booking-input">
            <label htmlFor="guests">Guests</label>
            <select
              id="guests"
              name="guests"
              value={booking.guests}
              onChange={handleBookingChange}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5+">5+ Guests</option>
            </select>
          </div>
          <button type="submit" className="booking-btn">
            Search Rooms
          </button>
        </div>
      </form>
    </div>
  );
}