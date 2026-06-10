import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Vite env vars require the VITE_ prefix and are accessed via import.meta.env
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      setStatus('Please configure EmailJS keys in .env (see .env.example).');
      return;
    }

    emailjs.send(serviceID, templateID, formData, publicKey)
      .then(() => {
        setStatus('Message sent successfully.');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setStatus('Failed to send message. Please try again later.');
      });
  };

  return (
    <section id="contact" className="section-section py-5">
      <div className="container">
        <div className="section-heading text-center mb-5" data-aos="fade-up">
          <span className="eyebrow">Contact</span>
          <h2>Get In Touch</h2>
          <p>Ready to start a project or collaborate? Send a message and I’ll respond shortly.</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="80">
            <div className="glass-card p-4">
              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input className="form-control" type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" name="message" rows="5" value={formData.message} onChange={handleChange} required />
                </div>
                <div className="col-12 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
                  <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
                  <span className="text-success">{status}</span>
                </div>
              </form>
              <div className="contact-meta mt-4 row gx-4 gy-3">
                <div className="col-md-6">
                  <div className="meta-card p-3">
                    <h6>Email</h6>
                    <p>hello@portfolio.dev</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="meta-card p-3">
                    <h6>Location</h6>
                    <p>Remote / Global</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
