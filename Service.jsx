import React, { useState } from "react";
import axios from "axios";

const services = [
  {
    name: "Oil Change",
    description: "Professional engine oil replacement and maintenance."
  },
  {
    name: "Car Wash",
    description: "Complete exterior and interior cleaning service."
  },
  {
    name: "Repair Service",
    description: "Expert vehicle diagnosis and repair solutions."
  },
  {
    name: "Tire Service",
    description: "Tire replacement, balancing, and wheel alignment."
  }
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    vehicleNumber: "",
    date: ""
  });

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        {
          ...form,
          service: selectedService
        }
      );

      alert("Booking Successful!");

      setSelectedService(null);

      setForm({
        customerName: "",
        phone: "",
        vehicleNumber: "",
        date: ""
      });

    } catch (error) {
      alert("Booking failed. Please try again.");
    }
  };

  return (
    <div>
      <h2>Our Services</h2>

      {services.map((service, index) => (
        <div key={index} className="service-card">
          <h3>{service.name}</h3>

          <p>{service.description}</p>

          <button
            onClick={() => setSelectedService(service.name)}
          >
            Book Now
          </button>
        </div>
      ))}

      {selectedService && (
        <div className="booking-modal">
          <h2>Book {selectedService}</h2>

          <form onSubmit={handleBooking}>
            <input
              type="text"
              placeholder="Customer Name"
              required
              value={form.customerName}
              onChange={(e) =>
                setForm({...form, customerName: e.target.value})
              }
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              value={form.phone}
              onChange={(e) =>
                setForm({...form, phone: e.target.value})
              }
            />

            <input
              type="text"
              placeholder="Vehicle Number"
              required
              value={form.vehicleNumber}
              onChange={(e) =>
                setForm({...form, vehicleNumber: e.target.value})
              }
            />

            <input
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              value={form.date}
              onChange={(e) =>
                setForm({...form, date: e.target.value})
              }
            />

            <button type="submit">
              Confirm Booking
            </button>

            <button
              type="button"
              onClick={() => setSelectedService(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Services;
