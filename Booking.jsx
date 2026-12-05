
import React, { useState } from "react";

function Booking() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    date: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldBookings = JSON.parse(
      localStorage.getItem("vehicleBookings") || "[]"
    );

    const newBooking = {
      ...form,
      id: Date.now(),
      status: "Pending"
    };

    localStorage.setItem(
      "vehicleBookings",
      JSON.stringify([...oldBookings, newBooking])
    );

    alert("Booking Successfully Submitted!");

    setForm({
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      date: "",
      message: ""
    });
  };

  return (
    <>
      <section className="page-banner">
        <h1>Vehicle Booking</h1>
        <p>Book your preferred vehicle easily</p>
      </section>

      <section className="booking-section">

        <div className="booking-info">
          <h2>Book Your Vehicle</h2>

          <p>
            Fill in your details and select your preferred
            vehicle to submit a booking request.
          </p>

          <h3>Why Choose Us?</h3>

          <ul>
            <li>Simple booking process</li>
            <li>Easy vehicle selection</li>
            <li>Quick booking request</li>
            <li>Organized booking records</li>
          </ul>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <h2>Booking Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Select Vehicle</label>
          <select
            name="vehicle"
            value={form.vehicle}
            onChange={handleChange}
            required
          >
            <option value="">Select Vehicle</option>
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="SUV">SUV</option>
            <option value="Bus">Bus</option>
            <option value="Van">Van</option>
          </select>

          <label>Booking Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.date}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Enter your message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit" className="primary-btn">
            Submit Booking
          </button>

        </form>
      </section>
    </>
  );
}

export default Booking;