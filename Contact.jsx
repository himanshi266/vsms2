import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your message has been submitted!");

    e.target.reset();
  };

  return (
    <>
      <section className="page-banner">
        <h1>Contact Us</h1>
        <p>We are always ready to help you</p>
      </section>

      <section className="contact-section">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            Contact us for any questions about our Vehicle
            Management System.
          </p>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>Address</h3>
              <p> Anand, Gujarat, India</p>
            </div>
          </div>

          <div className="contact-item">
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <h3>Email</h3>
              <p>support@vehiclems.com</p>
            </div>
          </div>

          <div className="contact-item">
            <Clock />
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday: 9 AM - 6 PM</p>
            </div>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>Send Message</h2>

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            required
          />

          <label>Your Message</label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            required
          />

          <button type="submit" className="primary-btn">
            Send Message
          </button>

        </form>

      </section>
    </>
  );
}

export default Contact;