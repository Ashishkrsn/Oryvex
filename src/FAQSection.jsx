import React, { useState } from 'react';
import { Mail, Phone, MapPin, Plus, Minus, Linkedin, Instagram, Send } from 'lucide-react';

const faqs = [
  {
    question: 'What IT services do you provide?',
    answer: 'ORYVEX helps with computer and laptop support, Wi-Fi and network solutions, cyber security, printing and scanner support, smart home services, installation and setup, and tailored technology solutions for businesses.'
  },
  {
    question: 'Do you offer on-site support?',
    answer: 'Yes. On-site support can be arranged when a problem needs hands-on diagnosis, installation, repair or configuration. Remote assistance may also be available for issues that can be resolved securely online.'
  },
  {
    question: 'Can you help with both home and business IT setup?',
    answer: 'Yes. We support home users as well as businesses, from personal computers and home networks to office connectivity, devices, security and ongoing technology support.'
  },
  {
    question: 'How quickly can you respond to an issue?',
    answer: 'Response time depends on the nature of the issue, its urgency and technician availability. Contact our team with a short description of the problem so we can advise on the next available support.'
  },
  {
    question: 'Do you provide ongoing IT support or maintenance plans?',
    answer: 'Yes. Ongoing support and maintenance can be discussed for home users and businesses. We can help plan regular checks, troubleshooting and continued assistance around your requirements.'
  }
];

function ContactItem({ icon: Icon, children, href }) {
  const content = <><span className="faq-contact-icon"><Icon size={16} strokeWidth={1.8} /></span><span>{children}</span></>;
  return href ? <a className="faq-contact-item" href={href}>{content}</a> : <div className="faq-contact-item">{content}</div>;
}

function ContactCard() {
  return (
    <aside className="faq-contact-card" aria-label="Contact information">
      <h3>Get in Touch</h3>
      <p className="faq-contact-intro">Have more questions? We’re here to help.<br />Reach out to our team anytime.</p>
      <div className="faq-contact-label">CONTACT</div>
      <div className="faq-contact-list">
        <ContactItem icon={Mail}>Your business email</ContactItem>
        <ContactItem icon={Phone}>Your contact number</ContactItem>
        <ContactItem icon={MapPin}>Your business location</ContactItem>
      </div>
      <div className="faq-social-area">
        <div className="faq-contact-label">FOLLOW US</div>
        <div className="faq-socials">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
          <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X"><span className="faq-x-mark">𝕏</span></a>
          <a href="https://telegram.org/" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={15} /></a>
        </div>
      </div>
    </aside>
  );
}

function FAQList() {
  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index + 1}`;
        return (
          <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
            <button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? -1 : index)}>
              <span>{index + 1}. {faq.question}</span>
              <span className="faq-toggle" aria-hidden="true">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
            </button>
            {isOpen && <div className="faq-answer" id={answerId}>{faq.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}

export default function FAQSection() {
  return (
    <section className="faq-section" data-reveal id="faq">
      <div className="faq-heading-row">
        <h2>Frequently Asked<br /><span>Questions</span></h2>
        <p>Here, you’ll find answers to common questions about our services and policies.<br className="faq-wide-break" /> If you have more questions, feel free to reach out!</p>
      </div>
      <div className="faq-content-grid">
        <ContactCard />
        <FAQList />
      </div>
    </section>
  );
}
