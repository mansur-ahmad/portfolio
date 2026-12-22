'use client';

import { useState, type FormEvent } from 'react';

import { Mail, MapPin, Send, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Message from ${formData.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    const mailtoUrl = `mailto:hafezmansura@gmail.com?subject=${subject}&body=${body}`;

    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Contact Heading */}
        <div className="contact-heading">
          <span className="section-tag">
            <Sparkles size={15} />
            GET IN TOUCH
          </span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have a project idea or want to connect? Feel free to contact me
            through any of the options below.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Let's Talk</h3>

            {/* Availability Card */}
            <div className="contact-availability">
              <div className="availability-dot" />

              <div>
                <span>AVAILABLE FOR OPPORTUNITIES</span>
                <p>Open to new projects and collaborations.</p>
              </div>
            </div>

            <p>
              I'm always interested in learning, discussing ideas and exploring
              new opportunities. Feel free to reach out!
            </p>

            {/* Email */}
            <a
              href="mailto:hafezmansura@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email Me</span>
                <p>hafezmansura@gmail.com</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/880+163206912"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
              aria-label="Contact me on WhatsApp"
              title="WhatsApp"
            >
              <div className="contact-info-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.93-11.92a11.85 11.85 0 0 0-3.48-8.43ZM12.07 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.03c-.01 5.46-4.46 9.91-9.96 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                </svg>
              </div>

              <div>
                <span>WhatsApp</span>
                <p>0163206912</p>
              </div>
            </a>

            {/* Location */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <p>Bangladesh</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-socials">
              {/* GitHub */}
              <a
                href="https://github.com/mansur-ahmad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                title="GitHub"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.7 2.05 3.36 1.44.1-.73.39-1.23.7-1.51-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/hafez_mansura/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram profile"
                title="Instagram"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/mdmansurahmadwp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook profile"
                title="Facebook"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <label htmlFor="contact-name">Your Name</label>

              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={e =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-email">Your Email</label>

              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={e =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-message">Your Message</label>

              <textarea
                id="contact-message"
                placeholder="Write your message..."
                rows={5}
                value={formData.message}
                onChange={e =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>

            <p className="contact-form-note">
              Your message will open in your default email application.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
