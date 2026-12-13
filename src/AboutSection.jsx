import React from 'react';

const metrics = [
  { value: '5', suffix: '+', title: 'Service Areas', detail: <>From devices to<br />networks</> },
  { value: '100', suffix: '+', title: <>Happy<br />Customers</>, detail: <>Homes &amp;<br />businesses</> },
  { value: '3', suffix: '+', title: <>Years of<br />Experience</>, detail: <>Reliable and<br />trusted<br />support</> },
];

export default function AboutSection() {
  return (
    <section className="about-section" data-reveal id="about-us" aria-labelledby="about-title">
      <div className="about-copy">
        <div className="about-eyebrow"><span className="about-eyebrow-dot" />ABOUT US</div>
        <h2 id="about-title">Making Technology<br /><span>Work for People.</span></h2>
        <p className="about-description">
          We’re an IT support company focused on <strong>one</strong><br className="about-desktop-break" />
          simple goal — helping homes and<br className="about-desktop-break" />
          businesses stay connected, productive and<br className="about-desktop-break" />
          worry-free.
        </p>
        <div className="about-metrics" id="about-details">
          {metrics.map((metric, index) => (
            <div className="about-metric" key={index}>
              <div className="metric-value">{metric.value}<span>{metric.suffix}</span></div>
              <div className="metric-title">{metric.title}</div>
              <div className="metric-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
        <a className="about-cta" href="#about-details">Learn More About Us</a>
      </div>
      <div className="about-image-wrap">
        <img src="/about-technician.png" alt="Technician repairing a computer motherboard at a workbench" className="about-image" />
      </div>
    </section>
  );
}
