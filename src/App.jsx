import React from "react";
import "./App.css";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function App() {
  const handleContactClick = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 🚀");
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">&lt;Jatin.dev /&gt;</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button className="hire-btn" onClick={handleContactClick}>Hire Me</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <span className="badge">Available for opportunities</span>
          <h1>
            Hi, I’m <br />
            <span className="gradient-text">Jatin Choudhary</span>
          </h1>
          <h3>Full-Stack Developer</h3>
          <p>
            I build scalable, user-friendly web applications with a strong foundation in
            Data Structures and Algorithms.
          </p>
          <div className="hero-buttons">
            <button className="btn">View Projects</button>
            <button className="btn outline" onClick={handleContactClick}>Contact Me</button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Profile"
            className="profile-img"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate Full-Stack Developer who enjoys building practical and meaningful
          applications and writing clean, maintainable code.
        </p>
        <div className="about-skills">
          {["Clean Code", "Data Structures", "Full-Stack Development", "Problem Solving"].map(skill => (
            <div key={skill} className="card">{skill}</div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="skills">
        <h2>Technical Skills</h2>
        <div className="skill-grid">
          <div className="skill-box">
            <h3>Languages</h3>
            <p>Java, C++, Python, C</p>
          </div>
          <div className="skill-box">
            <h3>Core CS</h3>
            <p>DSA, DBMS, OS, CN</p>
          </div>
          <div className="skill-box">
            <h3>Frontend</h3>
            <p>React, JS, HTML, CSS</p>
          </div>
          <div className="skill-box">
            <h3>Backend</h3>
            <p>Node.js, Express.js, MongoDB</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
        <h2>Featured Projects</h2>
        <div className="project-grid">

          <div className="project-card">
            <h3>Airbnb Clone</h3>
            <p>Full-stack Airbnb-style platform with CRUD, auth, and MongoDB backend.</p>
            <p><strong>Tech:</strong> Node.js, Express, MongoDB</p>
            <a href="https://github.com/jatinchoudhary2005/airbnb-clone" target="_blank" rel="noreferrer">GitHub →</a>
          </div>

          <div className="project-card">
            <h3>Weather App</h3>
            <p>Real-time weather app using React and Weather API with dynamic UI.</p>
            <p><strong>Tech:</strong> React, OpenWeather API</p>
            <a href="https://github.com/jatinchoudhary2005/weather-app" target="_blank" rel="noreferrer">GitHub →</a>
          </div>

          <div className="project-card">
            <h3>ConnectPro</h3>
            <p>Mentor-mentee booking platform with sessions and profiles.</p>
            <p><strong>Tech:</strong> React, Node.js, MongoDB</p>
          </div>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <p className="contact-sub">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
          I'll try my best to get back to you!
        </p>

        <div className="contact-container">

          {/* Left Cards */}
          <div className="contact-cards">
            <div className="contact-card">
              <span>📧</span>
              <h4>Email</h4>
              <p>jc12102005@gmail.com</p>
            </div>

            <div className="contact-card">
              <span>📞</span>
              <h4>Phone</h4>
              <p>+91 80598 37790</p>
            </div>

            <div className="contact-card">
              <span>📍</span>
              <h4>Location</h4>
              <p>Bhiwani, Haryana, India</p>
            </div>

            {/* Social Icons */}
            <div className="social-card">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://linkedin.com/in/jatin-choudhary-ba960b292/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
              <a href="https://github.com/jatinchoudhary2005" target="_blank" rel="noreferrer"><FaGithub /></a>
              <a href="https://leetcode.com" target="_blank" rel="noreferrer"><SiLeetcode /></a>
            </div>
          </div>

          {/* Right Form */}
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <input type="text" placeholder="Subject" required />
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <textarea rows="5" placeholder="Your message here..." required></textarea>
            <button type="submit" className="hire-btn">Send Message</button>
          </form>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Jatin Choudhary • Full-Stack Developer</p>
      </footer>

    </div>
  );
}
