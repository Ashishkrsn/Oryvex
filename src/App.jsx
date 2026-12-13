import React, { Suspense, useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
// Load each page section independently. This prevents one section's module
// failure from stopping the entire homepage from rendering.
const AboutSection = React.lazy(() => import('./AboutSection.jsx'));
const ServicesSection = React.lazy(() => import('./ServicesSection.jsx'));
const ProcessSection = React.lazy(() => import('./ProcessSection.jsx'));
const DifferenceSection = React.lazy(() => import('./DifferenceSection.jsx'));
const FAQSection = React.lazy(() => import('./FAQSection.jsx'));
const TestimonialsSection = React.lazy(() => import('./TestimonialsSection.jsx'));
const ClosingSection = React.lazy(() => import('./ClosingSection.jsx'));

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) {
    console.error(`[ORYVEX section: ${this.props.name}]`, error);
  }
  render() {
    if (this.state.error) {
      return (
        <section className="section-runtime-error" role="alert">
          <p>SECTION LOAD ERROR · {this.props.name}</p>
          <h2>This section could not load.</h2>
          <pre>{String(this.state.error?.stack || this.state.error)}</pre>
        </section>
      );
    }
    return this.props.children;
  }
}

function SafeSection({ name, children }) {
  return (
    <SectionErrorBoundary name={name}>
      <Suspense fallback={<div className="section-loading" aria-label={`Loading ${name}`} />}>
        {children}
      </Suspense>
    </SectionErrorBoundary>
  );
}

const navItems = [
  ['About us', '#about-us'],
  ['Services', '#services'],
  ['Industries', '#why-oryvex'],
  ['Case Studies', '#testimonials'],
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Oryvex home">
      <img className="brand-logo" src="/oryvex-logo.png" alt="ORYVEX" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Brand />
      <nav className={`main-nav ${open ? 'is-open' : ''}`} id="main-nav" aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="pages-link" href="#faq" onClick={() => setOpen(false)}>Pages <ChevronDown size={14} strokeWidth={1.8} /></a>
      </nav>
      <a className="header-cta" href="#contact">Start a Project <ArrowRight size={19} strokeWidth={1.8} /></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  );
}

function OrbitBackground() {
  return (
    <div className="orbit-scene" aria-hidden="true">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbit-core" />
      <i className="star star-one" /><i className="star star-two" />
      <i className="star star-three" /><i className="star star-four" />
      <i className="star star-five" />
    </div>
  );
}

function ClientAvatars() {
  return (
    <div className="client-proof">
      <div className="avatar-stack" aria-hidden="true">
        <span className="avatar avatar-one"><img src="/client-avatar-01.webp" alt="" /></span>
        <span className="avatar avatar-two"><img src="/client-avatar-02.webp" alt="" /></span>
        <span className="avatar avatar-three"><img src="/client-avatar-03.webp" alt="" /></span>
      </div>
      <span>150+ Satisfied Clients</span>
    </div>
  );
}

function ClientLogos() {
  return (
    <div className="client-strip" aria-label="Selected clients">
      <div className="client-logo nainer"><span className="n-mark">N</span>ainer</div>
      <div className="client-logo helpag"><span className="help-icon">Ⅱ</span><span><strong>HELP AG</strong><small>AN E&amp;G ENTERPRISE COMPANY</small></span></div>
      <div className="client-logo rotary">Rotary <span className="rotary-symbol">✺</span></div>
      <div className="client-logo popvue">popvue</div>
      <div className="client-logo honeywell">HONEYWELL</div>
      <div className="client-logo evergreen"><span className="evergreen-mark">e</span><span><strong>EVERGREEN</strong><small>SUSTAINABLE SOLUTIONS</small></span></div>
    </div>
  );
}

function Hero() {
  return (
    <main id="home">
      <section className="hero">
        <OrbitBackground />
        <div className="hero-content">
          <div className="trust-pill"><span className="pill-dot" /> TRUSTED TECHNOLOGY PARTNER SINCE 2007</div>
          <h1>Shaping the Future of<br className="desktop-break" /> Businesses with <span>Intelligent</span><br className="desktop-break" /> Solutions</h1>
          <p className="hero-description">
            From Embedded Systems and Edge AI to AI-powered software, IoT, cloud, and enterprise<br className="wide-break" />
            platforms, we help businesses design, build, and scale technology solutions that automate<br className="wide-break" />
            operations, accelerate innovation, and deliver measurable business outcomes.
          </p>
          <div className="hero-actions">
            <a className="primary-cta" href="#contact">Start a Project <ArrowRight size={21} strokeWidth={1.8} /></a>
            <ClientAvatars />
          </div>
        </div>
      </section>
      <ClientLogos />
    </main>
  );
}

function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((target) => target.classList.add('is-visible'));
      return undefined;
    }
    const observed = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const scan = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (node.matches?.('[data-reveal]') && !observed.has(node)) {
        observed.add(node);
        observer.observe(node);
      }
      node.querySelectorAll?.('[data-reveal]').forEach((target) => {
        if (!observed.has(target)) {
          observed.add(target);
          observer.observe(target);
        }
      });
    };
    scan(document.documentElement);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(scan));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-shell">
      <Header />
      <Hero />
      <SafeSection name="About Us"><AboutSection /></SafeSection>
      <SafeSection name="Services"><ServicesSection /></SafeSection>
      <SafeSection name="Our Process"><ProcessSection /></SafeSection>
      <SafeSection name="What Makes Us Different"><DifferenceSection /></SafeSection>
      <SafeSection name="Frequently Asked Questions"><FAQSection /></SafeSection>
      <SafeSection name="Testimonials"><TestimonialsSection /></SafeSection>
      <SafeSection name="Closing CTA and Footer"><ClosingSection /></SafeSection>
    </div>
  );
}

export default App;
