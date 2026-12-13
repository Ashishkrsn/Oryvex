import React from 'react';

const comparisonRows = [
  ['Pretty designs only', 'Strategy + design + development'],
  ['Slow communication', 'Fast, collaborative process'],
  ['Generic templates', 'Solutions tailored to your business'],
  ['Launch and disappear', 'Long-term support partner'],
  ['SEO added later', 'Performance-focused from the start'],
];

const strengths = [
  'Strategy-led approach',
  'Experienced team',
  'End-to-end support',
  'Transparent process',
];

export default function DifferenceSection() {
  return (
    <section className="difference-section" data-reveal id="why-oryvex" aria-labelledby="difference-title">
      <div className="difference-layout">
        <div className="difference-copy">
          <div className="difference-eyebrow"><span /> WHAT MAKE US DIFFERENT</div>
          <h2 id="difference-title">
            We’re Not the Agency<br className="difference-desktop-break" />
            That Disappears <span>After<br className="difference-desktop-break" /> Launch.</span>
          </h2>
          <p>
            Strategy, design, engineering and ongoing support under one
            roof — partnered with you for long-term growth, not just a one-
            time project.
          </p>
          <div className="difference-strengths">
            {strengths.map((strength) => <div className="difference-strength" key={strength}>{strength}</div>)}
          </div>
        </div>

        <div className="difference-table-wrap">
          <table className="difference-table">
            <thead>
              <tr>
                <th scope="col">Typical Agency</th>
                <th scope="col">Our Company</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([typical, oryvex]) => (
                <tr key={typical}>
                  <td>{typical}</td>
                  <td>{oryvex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
