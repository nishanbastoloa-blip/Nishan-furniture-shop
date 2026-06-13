import React from "react";
import { Star } from "lucide-react";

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
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "1.5rem",
    borderRadius: "1.25rem",
    border: "1px solid #F0E4D8",
    boxShadow: "0 6px 20px rgba(75,46,23,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  stars: {
    display: "flex",
    gap: "2px",
    color: "#D4A24E",
  },
  text: {
    color: "#4A352A",
    fontSize: "0.95rem",
    lineHeight: "1.6",
    margin: 0,
    flexGrow: 1,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "0.5rem",
  },
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6F4E37 0%, #3B2417 100%)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    fontSize: "0.9rem",
    flexShrink: 0,
  },
  name: {
    fontWeight: "600",
    color: "#3B2417",
    fontSize: "0.9rem",
    margin: 0,
  },
  date: {
    color: "#A98B75",
    fontSize: "0.78rem",
    margin: 0,
  },
};

const reviews = [
  { name: "Sarah Mitchell", text: "Absolutely love this coffee! The aroma alone is worth every penny, and the taste is even better. Will be ordering again soon.", date: "March 2, 2026" },
  { name: "James Carter", text: "Fast shipping and the packaging was beautiful. The flavor is rich and smooth, exactly what I needed to start my mornings right.", date: "February 28, 2026" },
  { name: "Priya Sharma", text: "Best coffee subscription I've tried. Consistent quality every single time and customer support is incredibly responsive.", date: "February 25, 2026" },
  { name: "David Lopez", text: "The medium roast is perfection. Not too bitter, not too acidic. My whole family is hooked now.", date: "February 20, 2026" },
  { name: "Emily Chen", text: "I was skeptical about ordering coffee online but this exceeded my expectations. Tastes like it came straight from a café.", date: "February 18, 2026" },
  { name: "Michael Thompson", text: "Five stars isn't enough! The blend is bold and aromatic. Already recommended to all my coworkers.", date: "February 15, 2026" },
  { name: "Anjali Rao", text: "Great value for the quality you get. The beans are always fresh and the grind is perfect for my French press.", date: "February 10, 2026" },
  { name: "Robert Kim", text: "Customer service went above and beyond when my order was delayed. The coffee itself is outstanding too.", date: "February 8, 2026" },
  { name: "Laura Bennett", text: "This has become part of my daily routine. Smooth, rich, and never bitter. Couldn't ask for more.", date: "February 4, 2026" },
  { name: "Daniel Garcia", text: "Ordered as a gift for my dad and he hasn't stopped talking about it. Definitely ordering more for myself.", date: "January 30, 2026" },
  { name: "Sophia Turner", text: "The packaging keeps the beans fresh for weeks. Quality and attention to detail really shows.", date: "January 27, 2026" },
  { name: "Thomas Nguyen", text: "Hands down the best coffee I've had delivered to my door. Smooth finish with a hint of chocolate notes.", date: "January 22, 2026" },
];

const Reviews = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.heading}>
          <h2 style={styles.h2}>What Our Customers Say</h2>
          <p style={styles.subtext}>
            Thousands of coffee lovers trust Cumtumore for their daily brew.
            Here's what some of them have to say.
          </p>
        </div>

        <div style={styles.grid}>
          {reviews.map((review, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="#D4A24E" stroke="#D4A24E" />
                ))}
              </div>
              <p style={styles.text}>{review.text}</p>
              <div style={styles.footer}>
                <div style={styles.avatar}>
                  {review.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p style={styles.name}>{review.name}</p>
                  <p style={styles.date}>{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;