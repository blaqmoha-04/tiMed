import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { GeometryField } from "../components/GeometryField";
import { usePageMeta } from "../hooks/usePageMeta";
import { socialLinks } from "../data/contacts";

export function ContactPage() {
  usePageMeta(
    "Contact — tiMed.dev",
    "Contact Sadik Tijani Mohammed about web development."
  );

  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          showToast("Your message has been sent successfully. I'll get back to you soon!", "success");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          showToast("Oops! Something went wrong. Please try again later.", "error");
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <>
      <section className="page-intro contact-intro geometry-surface">
        <div className="page-intro-inner">
          <h1 className="page-title">Let's Connect</h1>
          <p className="page-lead">
            I'm always open to discussing new projects, creative ideas, or even
            just grabbing a virtual coffee. Feel free to reach out—I usually
            respond within 24 hours.
          </p>
        </div>
        <GeometryField layoutIndex={3} />
      </section>
      <div className="page-content contact-page-content">
        <div className="contact-grid">
          <section className="contact-form-section">
            <h2>Send a Direct Message</h2>
            <form className="contact-form" ref={form} onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="user_name">Name</label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="user_email">Email</label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or what's on your mind..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </section>

          <div className="contact-methods">
            <section className="contact-method contact-direct">
              <h2>Direct Lines</h2>
              <div className="contact-group">
                <a
                  className="contact-channel-link"
                  href="mailto:sadiktijanimohammed@gmail.com?subject=Hello%20Sadik"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <div className="link-info">
                    <span className="link-label">Email</span>
                    <span className="link-value">sadiktijanimohammed@gmail.com</span>
                  </div>
                </a>
                <a
                  className="contact-channel-link"
                  href="https://wa.me/233244726234"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/tiMed/assets/icons/whatsapp.svg" alt="" aria-hidden="true" />
                  <div className="link-info">
                    <span className="link-label">WhatsApp</span>
                    <span className="link-value">Message me anytime</span>
                  </div>
                </a>
              </div>
            </section>

            <section className="contact-method contact-social">
              <h2>Social Presence</h2>
              <div className="social-links">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path fill="currentColor" d={link.iconPath} />
                    </svg>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {toast.show && (
        <div className={`contact-toast ${toast.type}`} role="status" aria-live="polite">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="toast-icon">
            {toast.type === "success" ? (
              <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></>
            ) : (
              <circle cx="12" cy="12" r="10"></circle>
            )}
          </svg>
          <div className="toast-content">
            <span className="toast-title">{toast.type === "success" ? "Message Sent!" : "Error"}</span>
            <span className="toast-desc">{toast.message}</span>
          </div>
          <button className="toast-close-btn" onClick={() => setToast({ ...toast, show: false })}>×</button>
        </div>
      )}
    </>
  );
}
