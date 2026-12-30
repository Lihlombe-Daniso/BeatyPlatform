import { useState } from "react";
import "./App.css";
function App() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [service, setService] = useState("Website Development");
const [message, setMessage] = useState("");
const sendEnquiry = (e) => {
e.preventDefault();
const subject = encodeURIComponent("NovaTech Technologies Enquiry");
const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Service: ${service}
Message: ${message}`
);
window.location.href =
`mailto:novatech1@gmail.com?subject=${subject}&body=${body}`;
};
const services = [
{
icon: "⌘",
title: "Website Development",
description:
"Professional, responsive websites that help businesses establish their online presence.",
},
{
icon: "▣",
title: "Mobile Applications",
description:
"Modern mobile application solutions designed around customer needs.",
},
{
icon: "◇",
title: "Custom Software",
description:
"Innovative software solutions designed to simplify business operations.",
},
];
const projects = [
{
number: "01",
title: "Beauty Connect",
category: "MARKETPLACE APPLICATION",
description:
"A beauty services marketplace concept connecting customers with beauty professionals.",
},
{
number: "02",
title: "Business Website",
category: "WEB DEVELOPMENT",
description:
"A demonstration of modern business website design and digital branding.",
},
{
number: "03",
title: "Smart Booking",
category: "BOOKING SOLUTION",
description:
"A booking system concept designed to simplify service reservations.",
},
];
return (
<>
{/* NAVIGATION */}
<header className="navbar">
<div className="logo">
<div className="logo-icon">N</div>
<div>
<h2>NOVATECH</h2>
<small>TECHNOLOGIES</small>
</div>
</div>
<nav className="nav-links">
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#services">Services</a>
<a href="#projects">Our Work</a>
<a href="#contact" className="contact-link">
Contact Us
</a>
</nav>
</header>
{/* HOMEPAGE */}
<main>
<section className="hero" id="home">
<div className="hero-content">
<div className="eyebrow">
INNOVATION. DEVELOPMENT. POSSIBILITIES.
</div>
<h1>
Building the future through{" "}
<span>technology.</span>
</h1>
<p>
We create innovative digital experiences and modern
technology solutions that help businesses grow,
connect and succeed.
</p>
<div className="buttons">
<a href="#services" className="btn btn-primary">
Explore Our Services ↗
</a>
<a href="#projects" className="btn btn-outline">
Discover Our Work
</a>
</div>
</div>
</section>
{/* ABOUT */}
<section className="section about" id="about">
<div className="section-label">
01 / ABOUT NOVATECH
</div>
<h2 className="section-title">
Technology creates <span>possibilities.</span>
</h2>
<p>
NovaTech Technologies is an emerging technology
business based in South Africa, focused on developing
innovative digital solutions for individuals and
businesses.
</p>
<br />
<p>
Our vision is to grow from a South African technology
business into an internationally recognised digital
solutions provider.
</p>
</section>
{/* SERVICES */}
<section className="section" id="services">
<div className="section-label">
02 / OUR SERVICES
</div>
<h2 className="section-title">
What we <span>do.</span>
</h2>
<div className="services-grid">
{services.map((item, index) => (
<article className="service-card" key={item.title}>
<div className="service-icon">
{item.icon}
</div>
<h3>{item.title}</h3>
<p>{item.description}</p>
<a href="#contact">
Enquire about this service ↗
</a>
</article>
))}
</div>
</section>
{/* PROJECTS */}
<section className="section projects" id="projects">
<div className="section-label">
03 / OUR PORTFOLIO
</div>
<h2 className="section-title">
Ideas into <span>reality.</span>
</h2>
<div className="projects-grid">
{projects.map((project) => (
<article
className="project-card"
key={project.number}
>
<div className="project-number">
PROJECT {project.number}
</div>
<h3>{project.title}</h3>
<small>{project.category}</small>
<p>{project.description}</p>
</article>
))}
</div>
<p style={{ marginTop: "25px", color: "#a5b3c8" }}>
Portfolio concepts and demonstrations. More completed
projects will be added as our business grows.
</p>
</section>
{/* CONTACT */}
<section className="section contact" id="contact">
<div className="section-label">
04 / GET IN TOUCH
</div>
<h2 className="section-title">
Let's build something <span>great.</span>
</h2>
<div className="contact-layout">
<div>
<h3>Have a project in mind?</h3>
<br />
<p>
Whether you need a website, mobile application
or custom software, we'd love to hear from you.
</p>
<br />
<p>
<strong>Location:</strong> South Africa
</p>
<br />
<p>
<strong>Business:</strong> NovaTech Technologies
</p>
</div>
<form
className="contact-form"
onSubmit={sendEnquiry}
>
<label>
Full Name
<input
type="text"
placeholder="Your name"
value={name}
onChange={(e) => setName(e.target.value)}
required
/>
</label>
<label>
Email Address
<input
type="email"
placeholder="Your email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
/>
</label>
<label>
Service Required
<select
value={service}
onChange={(e) => setService(e.target.value)}
>
<option>Website Development</option>
<option>Mobile Applications</option>
<option>Custom Software</option>
<option>Other</option>
</select>
</label>
<label>
Project Details
<textarea
rows={5}
placeholder="Tell us about your project..."
value={message}
onChange={(e) => setMessage(e.target.value)}
required
/>
</label>
<button
type="submit"
className="btn btn-primary"
>
Send Enquiry ↗
</button>
</form>
</div>
</section>
</main>
{/* FOOTER */}
<footer className="footer">
<div className="logo">
<div className="logo-icon">N</div>
<div>
<h2>NOVATECH</h2>
<small>TECHNOLOGIES</small>
</div>
</div>
<p>Innovation. Development. Possibilities.</p>
<small>
© {new Date().getFullYear()} NovaTech Technologies.
All rights reserved.
</small>
</footer>
</>
);
}
export default App;