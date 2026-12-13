import React from 'react';
import {
  ArrowRight, Phone, Mail, MapPin, Linkedin, Instagram, Youtube,
} from 'lucide-react';

const quickLinks = [
  ['Home', '#home'], ['About Us', '#about-us'], ['Services', '#services'],
  ['Our Process', '#our-process'], ['Why Oryvex', '#why-oryvex'],
  ['Testimonials', '#testimonials'], ['FAQs', '#faq'], ['Contact Us', '#contact']
];

const serviceLinks = [
  'IT Support', 'Device Setup & Installation', 'Network & Wi-Fi Solutions',
  'Data Backup & Recovery', 'Cybersecurity', 'Cloud Solutions',
  'Software & System Support', 'AMC & Ongoing Support'
];

function FooterBrand() {
  return (
    <a className="footer-brand" href="#home" aria-label="Oryvex home">
      <img src="/oryvex-logo.png" alt="ORYVEX" />
    </a>
  );
}

function ContactLine({ icon: Icon, children }) {
  return (
    <div className="footer-contact-line">
      <span className="footer-contact-icon"><Icon size={17} strokeWidth={1.8} /></span>
      <span>{children}</span>
    </div>
  );
}

export default function ClosingSection() {
  return (
    <>
      <section className="closing-cta" data-reveal id="contact" aria-labelledby="closing-title">
        <div className="closing-cta-image" aria-hidden="true" />
        <div className="closing-cta-copy">
          <h2 id="closing-title">Let’s Build a Smarter,<br />More Connected <span>Tomorrow.</span></h2>
          <p>Whether you need IT support, a new setup, or a customized solution, we’re here to help. Get in touch today and take the first step towards a more efficient, secure, and future-ready experience.</p>
        </div>
        <a className="discovery-button" href="#footer-contact">
          Book a Discovery Call <ArrowRight size={20} strokeWidth={1.9} />
        </a>
      </section>

      <footer className="oryvex-footer" data-reveal id="footer-contact">
        <div className="footer-network" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="footer-main">
          <div className="footer-about">
            <FooterBrand />
            <p>Your trusted partner for intelligent technology, infrastructure, and digital solutions. We help businesses and individuals stay secure, efficient, and ready for what’s next.</p>
            <div className="footer-socials" aria-label="Social media">
              <a href="#contact" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="#contact" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="#contact" aria-label="YouTube"><Youtube size={18} /></a>
              <a href="#footer-contact" aria-label="Contact Oryvex"><Mail size={17} /></a>
            </div>
          </div>

          <nav className="footer-column" aria-label="Quick links">
            <h3>Quick Links</h3>
            <span className="footer-heading-line" />
            {quickLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>

          <div className="footer-column">
            <h3>Our Services</h3>
            <span className="footer-heading-line" />
            {serviceLinks.map((service) => <a key={service} href="#services">{service}</a>)}
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <span className="footer-heading-line" />
            <ContactLine icon={Phone}>Phone number to be confirmed</ContactLine>
            <ContactLine icon={Mail}>Email address to be confirmed</ContactLine>
            <ContactLine icon={MapPin}>Office location to be confirmed</ContactLine>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Oryvex. All rights reserved.</span>
          <div><span>Terms &amp; Conditions</span><i /> <span>Privacy Policy</span></div>
        </div>
      </footer>
    </>
  );
}
