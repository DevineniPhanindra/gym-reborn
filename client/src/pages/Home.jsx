import { Link } from "react-router-dom";
import "../styles/home.css";

const features = [
  ["people", "Member Management", "Add, edit and renew memberships in one place."],
  ["envelope", "Email Reminders", "Members are notified before their plan expires."],
  ["bar-chart", "Dashboard", "See active and expired members at a glance."],
  ["shield-lock", "Secure Access", "Admin login protected with JWT authentication."],
  ["stars", "AI Renewal Emails", "Draft a friendly reminder with AI, then review it before sending."],
  ["search", "Quick Search", "Find any member by name, phone or email."],
];

const contacts = [
  ["telephone", "Phone", "+91 79954 09742", "tel:+XXXXXXXXX"],
  ["whatsapp", "WhatsApp", "+91 79954 09742", "https://wa.me/91XXXXXXXX"],
  ["envelope", "Email", "phanindra.devineni869@gmail.com", "mailto:phanindra.devineni869@gmail.com"],
];

const faqs = [
  ["Who can log in?", "Only the gym admin, using a protected login."],
  ["When are reminders sent?", "When a membership is within 7 days of expiring."],
  ["Does AI send emails by itself?", "No. The admin reviews every AI draft before sending it."],
];

function enquire(e) {
  e.preventDefault();
  const data = new FormData(e.target);
  const text = `Hi, I am ${data.get("name")} (${data.get("phone")}). I would like to know about Reborn Fitness.`;
  window.open(`https://wa.me/917995409742?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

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

      <header className="rf-hero rf-split">
        <div>
        <h1>Run your gym with less paperwork</h1>
        <p>Manage members, track memberships and send renewal reminders from one dashboard.</p>
        <Link to="/login" className="rf-btn">Get Started</Link>
        <a href="#features" className="rf-btn rf-outline">See Features</a>
        </div>
        <form className="rf-form" onSubmit={enquire}>
          <h2>Enquire now</h2>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required />
          <button type="submit">Send on WhatsApp</button>
        </form>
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

      <section className="rf-section">
        <h2>How it works</h2>
        <div className="rf-grid">
          {[["1. Add members", "Save contact details and membership dates."],
            ["2. Track expiry", "The dashboard shows who is active, expiring or expired."],
            ["3. Bring them back", "Send reminders and renew in a few clicks."]].map(([t, d]) => (
            <article key={t} className="rf-card"><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section className="rf-section rf-faq">
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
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
