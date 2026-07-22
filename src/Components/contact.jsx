import { Components } from "react";
import { useState } from "react";
import { ContactSubmit } from "../Components/Form";
import "./Style.css";

export function Contact() {
  const [status, setStatus] = useState("");

  function submitForm(e) {
    const result = ContactSubmit(e);

    setStatus(result);
  }
  return (
    <div className="Contact" id="contact" >
      <div className="contactInfo">
        <h2>Let's Connect</h2>

        <p>
          Ready to start your next high-fidelity project? Send me a message and
          let's create something extraordinary.
        </p>

        <div className="infoItem">
          <div className="infoIcon">
            <i className="fa-solid fa-envelope"></i>
          </div>

          <div>
            <h3>Email Me</h3>
            <p>
            <a href="mailto:abdosaif012@gmail.com" id="emailC">abdosaif012@gmail.com</a>
            </p>
          </div>
        </div>

        <div className="infoItem">
          <div className="infoIcon">
            <i className="fa-solid fa-location-dot"></i>
          </div>

          <div>
            <h3>Location</h3>
            <p>Menoufia ,Cairo ,Egypt</p>
          </div>
        </div>
      </div>
      <div className="contactContainer">
        <h2 id="contactTitle">Contact Me</h2>

        <form id="contactForm" onSubmit={submitForm}>
          <div className="inputGroup">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              placeholder="Enter subject"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="6"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          <button id="sendBtn" type="submit">
            Send Message
          </button>
          <p id="message">{status}</p>
        </form>
      </div>
    </div>
  );
}
