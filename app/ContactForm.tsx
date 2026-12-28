"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = "Portfolio enquiry from " + name.trim();
    const body = "Name: " + name.trim() + "\nEmail: " + (email.trim() || "Not provided") + "\n\nMessage:\n" + message.trim();
    const url = "https://wa.me/2347071723394?text=" + encodeURIComponent(subject + "\n\n" + body);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <h3>Send a message</h3>
    <p>Complete this form to open a WhatsApp message addressed to Simon. Nothing is sent until you review and send it in WhatsApp.</p>
    <div className="contact-fields">
      <div className="contact-field"><label htmlFor="contact-name">YOUR NAME</label><input id="contact-name" name="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required maxLength={80}/></div>
      <div className="contact-field"><label htmlFor="contact-email">EMAIL (OPTIONAL)</label><input id="contact-email" name="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" maxLength={120}/></div>
      <div className="contact-field full"><label htmlFor="contact-message">MESSAGE</label><textarea id="contact-message" name="message" value={message} onChange={e=>setMessage(e.target.value)} placeholder="What would you like to discuss?" required maxLength={2000}/></div>
    </div>
    <button className="contact-submit" type="submit">Continue to WhatsApp <span>↗</span></button>
    <div className="contact-footnote">This form uses WhatsApp to deliver your message; it does not store submissions on this website.</div>
  </form>;
}
