import React from 'react';
import { Headphones, CalendarDays, ShieldCheck } from 'lucide-react';

const processSteps = [
  {
    icon: Headphones,
    title: 'Understand Your Needs',
    description: 'We listen to your issue and identify the right solution for your home or business.',
  },
  {
    icon: CalendarDays,
    title: 'Plan the Right Solution',
    description: 'We explain the options, outline the next steps, and agree on a convenient time.',
  },
  {
    icon: ShieldCheck,
    title: 'Deliver Reliable Support',
    description: 'Our technicians get your technology working smoothly, with guidance when you need it.',
  },
];

export default function ProcessSection() {
  return (
    <section className="process-section" data-reveal id="our-process" aria-labelledby="process-title">
      <div className="process-layout">
        <div className="process-visual-column">
          <div className="process-eyebrow"><span className="process-eyebrow-dot" />OUR PROCESS</div>
          <h2 id="process-title">Working process<br /><span>From Issue to Resolution</span></h2>
          <p className="process-intro">
            Our collaborative approach transforms ideas into scalable digital<br className="process-desktop-break" />
            solutions through a clear process.
          </p>
          <div className="process-image-frame">
            <img
              src="/about-technician.png"
              alt="An Oryvex technician carefully repairing computer hardware at a workbench"
              className="process-image"
              loading="lazy"
            />
          </div>
        </div>

        <div className="process-steps" aria-label="Our three-step support process">
          {processSteps.map(({ icon: Icon, title, description }) => (
            <article className="process-step" key={title}>
              <Icon className="process-step-icon" size={35} strokeWidth={2.1} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
