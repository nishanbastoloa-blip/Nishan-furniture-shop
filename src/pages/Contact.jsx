import React from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

const styles = {
  section: {
    backgroundColor: "#FBF6F0",
    padding: "4rem 1.5rem",
    fontFamily: "system-ui, sans-serif",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "3.5rem",
  },
  h2: {
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#3B2417",
    margin: 0,
  },
  subtext: {
    marginTop: "1rem",
    color: "#8A6F5C",
    maxWidth: "600px",
    marginLeft: "auto",
    marginRight: "auto",
    lineHeight: "1.7",
    fontSize: "1rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2.5rem",
  },

  /* ── Form Card ── */
  formCard: {
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "1.5rem",
    boxShadow: "0 10px 30px rgba(75,46,23,0.10)",
    border: "1px solid #F0E4D8",
  },
  formTitle: {
    fontSize: "1.4rem",
    fontWeight: "600",
    color: "#3B2417",
    marginBottom: "1.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    width: "100%",
    border: "1px solid #E3D4C5",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    fontSize: "0.95rem",
    fontFamily: "inherit",
    color: "#3B2417",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxSizing: "border-box",
    backgroundColor: "#FFFDFB",
  },
  textarea: {
    width: "100%",
    border: "1px solid #E3D4C5",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    fontSize: "0.95rem",
    fontFamily: "inherit",
    color: "#3B2417",
    outline: "none",
    resize: "vertical",
    minHeight: "130px",
    boxSizing: "border-box",
    backgroundColor: "#FFFDFB",
  },
  submitBtn: {
    width: "100%",
    backgroundColor: "#6F4E37",
    color: "#ffffff",
    border: "none",
    borderRadius: "0.75rem",
    padding: "0.85rem 1rem",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "background-color 0.2s",
  },
  statusMsg: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "0.75rem 1rem",
    borderRadius: "0.75rem",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  successMsg: {
    backgroundColor: "#E8F5E9",
    color: "#2E7D32",
  },
  errorMsg: {
    backgroundColor: "#FDECEA",
    color: "#C62828",
  },

  /* ── Info Card ── */
  infoCard: {
    background: "linear-gradient(135deg, #6F4E37 0%, #3B2417 100%)",
    color: "#ffffff",
    padding: "2rem",
    borderRadius: "1.5rem",
    boxShadow: "0 10px 30px rgba(75,46,23,0.20)",
    display: "flex",
    flexDirection: "column",
  },
  infoTitle: {
    fontSize: "1.4rem",
    fontWeight: "600",
    marginBottom: "2rem",
  },
  infoItems: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  infoItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
  },
  iconWrap: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  infoLabel: {
    fontSize: "0.75rem",
    fontWeight: "600",
    opacity: 0.7,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "2px",
  },
  infoValue: {
    fontSize: "0.95rem",
    lineHeight: "1.6",
    margin: 0,
  },

  /* ── Trust Box ── */
  trustBox: {
    marginTop: "2rem",
    padding: "1.25rem 1.5rem",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: "1rem",
  },
  trustTitle: {
    fontSize: "1rem",
    fontWeight: "600",
    marginBottom: "0.75rem",
  },
  trustList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  trustItem: {
    fontSize: "0.875rem",
    opacity: 0.9,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  checkIcon: {
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.25)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    flexShrink: 0,
  },

  /* ── Map ── */
  mapWrap: {
    marginTop: "2.5rem",
    borderRadius: "1.5rem",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(75,46,23,0.10)",
    border: "1px solid #F0E4D8",
  },
};

const Contact = () => {
  const [status, setStatus] = React.useState("idle"); // idle | sending | success | error

  const handleFocus = (e) => {
    e.target.style.borderColor = "#B08968";
    e.target.style.boxShadow = "0 0 0 3px rgba(176,137,104,0.18)";
  };
  const handleBlur = (e) => {
    e.target.style.borderColor = "#E3D4C5";
    e.target.style.boxShadow = "none";
  };
  const handleBtnEnter = (e) => {
    e.currentTarget.style.backgroundColor = "#5A3E2B";
  };
  const handleBtnLeave = (e) => {
    e.currentTarget.style.backgroundColor = "#6F4E37";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    // Get a free access key at https://web3forms.com (takes 1 minute, no signup)
    formData.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY");
    formData.append("subject", "New message from Cumtumore Contact Form");
    formData.append("from_name", "Cumtumore Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>

        {/* Heading */}
        <div style={styles.heading}>
          <h2 style={styles.h2}>Contact customer</h2>
          <p style={styles.subtext}>
            Have questions about our products or need assistance with your
            order? Our team is always ready to help.
          </p>
        </div>

        <div style={styles.grid}>

          {/* Contact Form */}
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>Send Us a Message</h3>
            <form style={styles.form} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                style={styles.input}
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                style={styles.input}
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                style={styles.input}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              <textarea
                rows="5"
                name="message"
                placeholder="Write your message..."
                style={styles.textarea}
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
              />

              {status === "success" && (
                <div style={{ ...styles.statusMsg, ...styles.successMsg }}>
                  <CheckCircle size={18} />
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div style={{ ...styles.statusMsg, ...styles.errorMsg }}>
                  <AlertCircle size={18} />
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                style={{
                  ...styles.submitBtn,
                  opacity: status === "sending" ? 0.7 : 1,
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                }}
                disabled={status === "sending"}
                onMouseEnter={handleBtnEnter}
                onMouseLeave={handleBtnLeave}
              >
                <Send size={18} />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>Get In Touch</h3>

            <div style={styles.infoItems}>
              <div style={styles.infoItem}>
                <div style={styles.iconWrap}><Phone size={18} /></div>
                <div>
                  <p style={styles.infoLabel}>Phone</p>
                  <p style={styles.infoValue}>+977 98XXXXXXXX</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.iconWrap}><Mail size={18} /></div>
                <div>
                  <p style={styles.infoLabel}>Email</p>
                  <p style={styles.infoValue}>support@cumtumore.com</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.iconWrap}><MapPin size={18} /></div>
                <div>
                  <p style={styles.infoLabel}>Address</p>
                  <p style={styles.infoValue}>
                    Cumtumore Headquarters<br />
                    Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>

            <div style={styles.trustBox}>
              <h4 style={styles.trustTitle}>Why Customers Love Us</h4>
              <ul style={styles.trustList}>
                {[
                  "Premium quality products",
                  "Fast and reliable shipping",
                  "24/7 customer support",
                  "Trusted by thousands of happy customers",
                ].map((item) => (
                  <li key={item} style={styles.trustItem}>
                    <span style={styles.checkIcon}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Location Map */}
        <div style={styles.mapWrap}>
          <iframe
            title="Cumtumore Location Map"
            src="https://www.google.com/maps?q=Kathmandu,Nepal&output=embed"
            width="100%"
            height="350"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
};

export default Contact;