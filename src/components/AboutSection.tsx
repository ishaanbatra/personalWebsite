const educationTimeline = [
  {
    range: '2023–Present',
    org: 'Purdue University',
    role: 'B.S. Aerospace Engineering (Autonomy & Controls) + B.A. Political Science (International Affairs)',
    note: 'GPA: 3.63'
  },
  {
    range: 'Spring 2026',
    org: 'UC3M, Madrid',
    role: 'Study Abroad',
    note: 'Exchange program'
  }
];

const experienceTimeline = [
  {
    range: '2026–Present',
    org: 'forml',
    role: 'Intern'
  },
  {
    range: '2025–Present',
    org: 'Hoot',
    role: 'Co-founder',
    note: 'Course-specific AI TA, Secured $24k Funding, Implemented at Purdue'
  },
];

const contactLinks = [
  { label: 'GitHub', href: 'https://github.com/ishaanbatra' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ishaanbatra1' },
  { label: 'Spotify', href: 'https://open.spotify.com/user/ishaan2023223?si=a89b4771d88943de'}
];

const AboutSection = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="about-title">About</h2>
        <div className="about-layout">
          <div className="about-right">
            <div className="about-plate-row">
              <article className="about-plate about-plate-compact">
                <h3 className="about-plate-title">Contact</h3>
                <div className="about-contact-stack">
                  <p className="about-contact">
                    <span className="about-contact-label">Email</span>
                    <a className="about-email" href="mailto:ishaanbatra@gmail.com">ishaanbatra@gmail.com</a>
                  </p>
                  <p className="about-contact">
                    <span className="about-contact-label">Location</span>
                    <span>Palo Alto, CA</span>
                  </p>
                  <ul className="about-links">
                    {contactLinks.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="about-plate about-plate-wide">
                <h3 className="about-plate-title">The Apogee</h3>
                <p className="about-plate-body">
                  In the future, I hope to develop a United States where we all bike.
                </p>
                <p className="about-plate-body2">
                  Currently, I'm developing expertise in advanced controls systems, policy making, and AI transparency to work towards that.
                </p>
              </article>
            </div>

            <article className="about-plate about-plate-bottom">
              <h3 className="about-plate-title">My Near Future!</h3>
              <p className="about-plate-body">
                Next semester, I'll be piloting Hoot in courses at Purdue and MIT with my dear friend{' '}
                <a href="https://www.linkedin.com/in/alfonso-macarrein" target="_blank" rel="noreferrer">Alfonso Macarrein</a>. After that,
                I graduate and become a real adult! I will likely be in Brooklyn working full-time at forml while completing my
                masters in AAE at Purdue. Sadly, I have run out of things to say for this section; this is probably part of becoming a
                real adult. And a sign to not let shit become boring.
              </p>
            </article>

          </div>

          <div className="about-timeline">
            <div className="timeline-group">
              <ul className="timeline-list">
                {educationTimeline.map((item) => (
                  <li className="timeline-item" key={`${item.range}-${item.org}`}>
                    <span className="timeline-range">{item.range}</span>
                    <div className="timeline-details">
                      <span className="timeline-title">{item.org}</span>
                      <span className="timeline-role">{item.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="timeline-group">
              <ul className="timeline-list">
                {experienceTimeline.map((item) => (
                  <li className="timeline-item" key={`${item.range}-${item.org}`}>
                    <span className="timeline-range">{item.range}</span>
                    <div className="timeline-details">
                      <span className="timeline-title">{item.org}</span>
                      <span className="timeline-role">{item.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
