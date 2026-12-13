import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Professional, responsive, and highly reliable.',
    body: 'The team helped us plan our technology setup, improve our systems, and complete the work with clear communication at every step.',
    name: 'Client Name',
    role: 'Operations Manager, Client Company',
    initials: 'CM',
    tone: 'avatar-warm',
  },
  {
    quote: 'Great technical knowledge and quick support.',
    body: 'We value having a responsive technology partner who understands our requirements and provides practical guidance when we need it.',
    name: 'Client Name',
    role: 'Business Owner, Client Company',
    initials: 'BC',
    tone: 'avatar-cool',
  },
  {
    quote: 'A collaborative partner from start to finish.',
    body: 'The process was clear and well organised. We appreciated the attention to detail and the focus on finding the right solution.',
    name: 'Client Name',
    role: 'Project Lead, Client Company',
    initials: 'PL',
    tone: 'avatar-violet',
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card">
      <Quote className="testimonial-quote-icon" size={39} strokeWidth={0} fill="currentColor" aria-hidden="true" />
      <h3>{item.quote}</h3>
      <p className="testimonial-body">{item.body}</p>
      <div className="testimonial-author">
        <span className={`testimonial-avatar ${item.tone}`} aria-hidden="true">{item.initials}</span>
        <span className="testimonial-author-copy">
          <span className="testimonial-stars" aria-label="Rating placeholder">★★★★★</span>
          <strong>{item.name}</strong>
          <small>{item.role}</small>
        </span>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const visible = [testimonials[index], testimonials[(index + 1) % testimonials.length]];
  const move = (direction) => setIndex((current) => (current + direction + testimonials.length) % testimonials.length);

  return (
    <section className="testimonials-section" data-reveal id="testimonials">
      <div className="testimonials-main">
        <div className="testimonials-intro">
          <div className="section-eyebrow"><span /> WHAT OUR CLIENTS SAY</div>
          <h2>Testimonials from<br /><span>our clients</span></h2>
          <p>Our clients trust us for reliable IT support, seamless implementations, and long-term partnerships. Here’s what they have to say about working with us.</p>
          <a className="testimonials-view-link" href="#contact">View all Testimonials</a>
        </div>
        <div className="testimonials-cards" aria-live="polite">
          {visible.map((item, i) => <TestimonialCard key={`${index}-${i}`} item={item} />)}
        </div>
      </div>
      <div className="testimonials-footer">
        <div className="review-platforms" aria-label="Review platforms">
          <div className="review-platform"><span className="review-clutch">C</span><span><strong>Clutch Reviews</strong><small>Client review profile</small></span></div>
          <div className="review-platform"><span className="review-trust">★</span><span><strong>Trustpilot Reviews</strong><small>Client review profile</small></span></div>
          <div className="review-platform"><span className="review-google">G</span><span><strong>Google Reviews</strong><small>Client review profile</small></span></div>
        </div>
        <div className="testimonial-controls">
          <button type="button" aria-label="Previous testimonials" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next testimonials" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
      <p className="testimonial-content-note">Sample testimonial layout — replace with approved client quotes, names and verified review details before publishing.</p>
    </section>
  );
}
