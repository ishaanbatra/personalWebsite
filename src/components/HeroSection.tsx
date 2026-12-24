import Button from './Button';
import DitheredPhoto from './DitheredPhoto';
import NowPlaying from './NowPlaying';
import heroPhoto from '../assets/IMG_8691.jpg';
import heroElysium from '../assets/hero-elysium.jpg';

const focusAreas = [
  'Pedagogical Research',
  'Fixed Gear Bicycles',
  'Stainless Steel Cooking',
  'Opinion Writing',
  'Rust',
  'Liebestraum No. 3 (Love Dream, Liszt)',
];

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>Hi! My Name is Ishaan Batra.</h1>
          <p className="lead">
            I'm a current aerospace engineering + political science undergrad at Purdue University. 
            I like to hoop, play {' '}
            <a
              className="hero-inline-link"
              href="https://www.instagram.com/pourlamoi/"
              target="_blank"
              rel="noreferrer"
            >
              piano
            </a>
            , and climb. And also when people listen to my{' '}
            <a
              className="hero-inline-link"
              href="https://docs.google.com/document/d/1K51orVRA_dCG4_2G57PfnzshogHRZV4-XaXMdb2efQc/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              opinions
            </a>. But I love learning even more. 
            You can find all my ideas in here somewhere. And please share yours!
          </p>
          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              Browse Works
            </Button>
            <Button href="/ishaan-batra-resume.pdf" variant="secondary" target="_blank" rel="noreferrer">
              Download Résumé
            </Button>
            <Button href="#share-idea" variant="secondary">
              Share Your Idea!
            </Button>
          </div>
        </div>
        <div className="hero-media">
          <DitheredPhoto src={heroPhoto} hoverSrc={heroElysium} alt="Ishaan Batra" focusY={0.62} />
        </div>
        <div className="hero-status-band">
          <div className="focus-rotator">
            <span className="status-label">Currently relentlessly pursuing competency in</span>
            <ul className="focus-list">
              {focusAreas.map((focusArea) => (
                <li className="focus-list-item" key={focusArea}>
                  {focusArea}
                </li>
              ))}
            </ul>
          </div>
          <NowPlaying />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
