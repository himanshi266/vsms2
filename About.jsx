
import React from "react";
import { Link } from "react-router-dom";
import { Car, Users, CalendarCheck, Wrench } from "lucide-react";

function About() {
  return (
    <>
      <section className="page-banner">
        <h1>About Us</h1>
        <p>Know more about our Vehicle Management System</p>
      </section>

      <section className="about-section">

        <div className="about-image">
          <Car size={130} />
          <h2>VehicleMS</h2>
        </div>

        <div className="about-content">
          <span className="tag">ABOUT OUR PROJECT</span>

          <h2>Making Vehicle Management Easy</h2>

          <p>
            Vehicle Management System is a web-based application
            developed to manage vehicles, drivers, bookings and
            maintenance records.
          </p>

          <p>
            This system helps administrators maintain vehicle
            information and manage booking activities easily.
          </p>

          <ul>
            <li>Easy vehicle management</li>
            <li>Driver information management</li>
            <li>Online vehicle booking</li>
            <li>Vehicle maintenance records</li>
          </ul>

          <Link to="/booking" className="primary-btn">
            Book Vehicle →
          </Link>
        </div>

      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Our Main Modules</h2>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <Car size={35} />
            <h3>Vehicle</h3>
            <p>Vehicle details and records.</p>
          </div>

          <div className="service-card">
            <Users size={35} />
            <h3>Driver</h3>
            <p>Driver information.</p>
          </div>

          <div className="service-card">
            <CalendarCheck size={35} />
            <h3>Booking</h3>
            <p>Booking information.</p>
          </div>

          <div className="service-card">
            <Wrench size={35} />
            <h3>Maintenance</h3>
            <p>Service information.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;