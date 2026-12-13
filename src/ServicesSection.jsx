import React, { useMemo, useState } from 'react';
import {
  ArrowRight, Network, Router, ShieldCheck, Printer, Workflow,
  Monitor, Play,
} from 'lucide-react';

const serviceItems = [
  {
    title: 'Computer & laptop Support',
    description: 'Practical troubleshooting, repairs and performance support for everyday devices.',
    icon: Network,
    audience: 'home',
  },
  {
    title: 'WiFi & Network Solution',
    description: 'Reliable Wi-Fi coverage, secure network configuration and connectivity troubleshooting.',
    icon: Router,
    audience: 'business',
  },
  {
    title: 'Cyber Security',
    description: 'Security essentials that help protect devices, accounts, data and business systems.',
    icon: ShieldCheck,
    audience: 'business',
  },
  {
    title: 'Printing & Scanner Support',
    description: 'Setup and troubleshooting for printers, scanners, drivers and shared office devices.',
    icon: Printer,
    audience: 'home',
  },
  {
    title: 'Smart Home Services',
    description: 'Connected home devices configured to work together simply and reliably.',
    icon: Workflow,
    audience: 'home',
  },
  {
    title: 'Installation & Setup',
    description: 'Careful installation, configuration and handover for new technology and equipment.',
    icon: Monitor,
    audience: 'business',
  },
];

const tabs = [
  { label: 'All Services', value: 'all' },
  { label: 'Home Users', value: 'home' },
  { label: 'Business Solutions', value: 'business' },
];

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <div className="service-card-heading">
        <Icon className="service-icon" aria-hidden="true" strokeWidth={1.8} />
        <h3>{service.title}</h3>
      </div>
      <p>{service.description}</p>
      <a className="service-read-more" href="#contact">
        Read More <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [showVideoNote, setShowVideoNote] = useState(false);
  const visibleServices = useMemo(
    () => activeTab === 'all' ? serviceItems : serviceItems.filter((item) => item.audience === activeTab),
    [activeTab],
  );

  return (
    <section className="services-section" data-reveal id="services" aria-labelledby="services-title">
      <div className="services-topline">
        <div className="services-intro">
          <div className="services-eyebrow"><span />OUR SERVICES</div>
          <h2 id="services-title">Complete IT Support for<br /><span>Your Home</span> and Business.</h2>
        </div>
        <div className="services-tabs" role="tablist" aria-label="Filter services">
          {tabs.map((tab) => (
            <button
              className={`services-tab ${activeTab === tab.value ? 'is-active' : ''}`}
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.value}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`services-grid ${activeTab !== 'all' ? 'is-filtered' : ''}`}>
        {visibleServices.map((service) => <ServiceCard service={service} key={service.title} />)}
      </div>

      <div className="services-bottom-actions">
        <a className="services-book-cta" href="#contact">Book a Service <ArrowRight size={19} strokeWidth={1.9} /></a>
        <button className="services-watch" type="button" onClick={() => setShowVideoNote(true)}>
          <span className="services-play"><Play size={14} fill="currentColor" strokeWidth={1.5} /></span>
          <span className="services-watch-copy"><strong>Watch Our Services</strong><small>1 min</small></span>
        </button>
      </div>

      {showVideoNote && (
        <div className="services-video-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowVideoNote(false);
        }}>
          <div className="services-video-dialog" role="dialog" aria-modal="true" aria-labelledby="services-video-title">
            <button className="services-dialog-close" type="button" onClick={() => setShowVideoNote(false)} aria-label="Close">×</button>
            <div className="services-eyebrow"><span />ORYVEX TECHNOLOGIES</div>
            <h3 id="services-video-title">A closer look at our services</h3>
            <p>Our service overview video will be available here soon. In the meantime, explore the services above or book a consultation.</p>
            <a className="services-book-cta" href="#contact" onClick={() => setShowVideoNote(false)}>Book a Service <ArrowRight size={18} /></a>
          </div>
        </div>
      )}
    </section>
  );
}
