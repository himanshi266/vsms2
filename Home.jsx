
import React from "react";
import { Link } from "react-router-dom";
import {
  Car, Users, CalendarCheck, Wrench,
  ShieldCheck, Clock
} from "lucide-react";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">

          <span className="tag">WELCOME TO VEHICALS</span>

          <h1>
            Your Journey,
            <br />
            <span>Our Responsibility</span>
          </h1>

          <p>
            Manage vehicles, drivers, bookings and maintenance
            with our simple Vehicle Management System.
          </p>

          <div className="hero-buttons">
            <Link to="/booking" className="primary-btn">
              Book Vehicle →
            </Link>

            <Link to="/about" className="outline-btn">
              Learn More
            </Link>
          </div>

        </div>

        <div className="hero-image">
          <Car size={180} />
        </div>
      </section>

      <section className="section">

        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>What We Provide</h2>
          <p>All vehicle management services in one place.</p>
        </div>

        <div className="service-grid">

          <div className="service-card">
            <Car size={35} />
            <h3>Vehicle Management</h3>
            <p>Manage vehicle details and availability.</p>
          </div>

          <div className="service-card">
            <Users size={35} />
            <h3>Driver Management</h3>
            <p>Manage driver information and records.</p>
          </div>

          <div className="service-card">
            <CalendarCheck size={35} />
            <h3>Booking Management</h3>
            <p>Book your preferred vehicle easily.</p>
          </div>

          <div className="service-card">
            <Wrench size={35} />
            <h3>Maintenance</h3>
            <p>Manage vehicle service and maintenance.</p>
          </div>

        </div>
      </section>

      <section className="features">
        <div>
          <ShieldCheck size={35} />
          <h3>Safe Management</h3>
          <p>Organized vehicle records.</p>
        </div>

        <div>
          <Clock size={35} />
          <h3>Quick Booking</h3>
          <p>Simple booking process.</p>
        </div>
      </section>

      <section className="callout">
        <h2>Ready to Book Your Vehicle?</h2>
        <p>Book your preferred vehicle today.</p>
        <Link to="/booking" className="primary-btn">
          Book Now →
        </Link>
      </section>
    </>
  );
}

export default Home;