import { Link } from "react-router-dom";
import "../styles/home.css";

const features = [
  ["people", "Member Management", "Add, edit and renew memberships in one place."],
  ["envelope", "Email Reminders", "Members are notified before their plan expires."],
  ["bar-chart", "Dashboard", "See active and expired members at a glance."],
  ["shield-lock", "Secure Access", "Admin login protected with JWT authentication."],
];

const contacts = [
  ["telephone", "Phone", "+91 79954 09742", "tel:+917995409742"],
  ["whatsapp", "WhatsApp", "+91 79954 09742", "https://wa.me/917995409742"],
  ["envelope", "Email", "phanindra.devineni869@gmail.com", "mailto:phanindra.devineni869@gmail.com"],
];

function Home() {
  return (
    <div className="rf">
      <nav className="rf-nav">
        <span className="rf-logo">Reborn<b>Fitness</b></span>
        <div>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
          <Link to="/login" className="rf-btn">Admin Login</Link>
        </div>
      </nav>

      <header className="rf-hero">
        <h1>Run your gym with less paperwork</h1>
        <p>Manage members, track memberships and send renewal reminders from one dashboard.</p>
        <Link to="/login" className="rf-btn">Get Started</Link>
        <a href="#features" className="rf-btn rf-outline">See Features</a>
      </header>

      <section id="features" className="rf-section">
        <h2>Everything your front desk needs</h2>
        <div className="rf-grid">
          {features.map(([icon, title, text]) => (
            <article key={title} className="rf-card">
              <i className={`bi bi-${icon}`}></i>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="rf-section">
        <h2>Contact us</h2>
        <div className="rf-grid">
          {contacts.map(([icon, title, text, href]) => (
            <a key={title} href={href} className="rf-card">
              <i className={`bi bi-${icon}`}></i>
              <h3>{title}</h3>
              <p>{text}</p>
            </a>
          ))}
        </div>
      </section>

      <footer className="rf-footer">© {new Date().getFullYear()} Reborn Fitness</footer>
    </div>
  );
}

export default Home;
