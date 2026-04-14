import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkInDate: "",
    checkOutDate: "",
    guests: "1",
    roomType: "standard",
    message: "",
  });

  const validateForm = () => {
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.checkInDate ||
      !formData.checkOutDate
    ) {
      setError("Please fill in all required fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    if (new Date(formData.checkInDate) >= new Date(formData.checkOutDate)) {
      setError("Check-out date must be after check-in date");
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    const templateData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      checkInDate: formData.checkInDate,
      checkOutDate: formData.checkOutDate,
      guests: formData.guests,
      roomType: formData.roomType,
      message: formData.message,
    };

    emailjs
      .send(
        "service_h07btae",
        "template_m5pnecm",
        templateData,
        "drnII46LKt9WUMXLO"
      )
      .then(() => {
        setSuccess(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          checkInDate: "",
          checkOutDate: "",
          guests: "1",
          roomType: "standard",
          message: "",
        });
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to send booking. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="booking">
      <div className="booking-header">
        <h2>Book Your Room</h2>
        <p>Experience luxury at our premium hotel</p>
      </div>

      <form className="booking-form" onSubmit={sendEmail}>
        {error && <div className="error-message">{error}</div>}

        <div className="form-section">
          <h3>Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name *</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Booking Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="checkInDate">Check-in Date *</label>
              <input
                id="checkInDate"
                type="date"
                name="checkInDate"
                value={formData.checkInDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="checkOutDate">Check-out Date *</label>
              <input
                id="checkOutDate"
                type="date"
                name="checkOutDate"
                value={formData.checkOutDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guests">Number of Guests</label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Guests</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="roomType">Room Type</label>
              <select
                id="roomType"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
              >
                <option value="standard">Standard Room</option>
                <option value="deluxe">Deluxe Room</option>
                <option value="suite">Suite</option>
                <option value="penthouse">Penthouse</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Additional Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any special requests or additional information?"
                rows="5"
              />
            </div>
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          <span>{loading ? "Processing..." : "Complete Booking"}</span>
          {!loading && <span className="arrow">→</span>}
        </button>
      </form>

      {success && (
        <div className="modal-overlay">
          <div className="modal-box success-modal">
            <div className="modal-icon">✓</div>
            <h3>Booking Confirmed!</h3>
            <p>Thank you for your booking. We'll send you a confirmation email shortly.</p>
            <p className="modal-subtitle">Our team will contact you soon to finalize your reservation.</p>
            <button
              className="modal-btn"
              onClick={() => setSuccess(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}