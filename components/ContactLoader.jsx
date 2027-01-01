import React from "react";
import "./ContactLoader.css";

function ContactLoader({ message = "Sending your message…" }) {
  return (
    <div className="contact-loader" role="status" aria-live="polite" aria-atomic="true">
      <div className="contact-loader__wrapper" aria-hidden="true">
        <span className="contact-loader__circle" />
        <span className="contact-loader__circle" />
        <span className="contact-loader__circle" />
        <span className="contact-loader__shadow" />
        <span className="contact-loader__shadow" />
        <span className="contact-loader__shadow" />
      </div>
      <span className="contact-loader__message">{message}</span>
    </div>
  );
}

export default ContactLoader;
