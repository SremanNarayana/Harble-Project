import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { completedProjects, ongoingProjects, projectImage } from './projectDetails';
import ProjectDetail from './ProjectDetail';

const site = 'https://exquisite-lightyellow-chinchilla-13.hostingersite.com';

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

function VisionIcon({ type }) {
  if (type === 'vision') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;
  if (type === 'mission') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /><path d="M16 8l5-5" /><path d="M17 3h4v4" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.5 14.5A7 7 0 1 1 15.5 14.5C14.5 15.3 14 16 14 18h-4c0-2-.5-2.7-1.5-3.5z" /><path d="M12 2v2" /><path d="M4.9 5l1.4 1.4" /><path d="M19.1 5l-1.4 1.4" /></svg>;
}

function BuildingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-5h6v5" /><path d="M9 9h.01M15 9h.01M9 12h.01M15 12h.01" /></svg>;
}

function Header({ projectsActive }) {
  const [open, setOpen] = useState(false);
  const nav = [
    ['Home', '/'], ['About Us', '/about-us-2/'], ['Our Projects', '/projects/'],
    ['Services', '/services/'], ['Joint Ventures', '/joint-ventures/'], ['Contact Us', '/contact-us/'],
  ];
  return <header className="site-header">
    <div className="propleaf-header">
      <div className="header-inner">
        <a className="logo-box" href="#/" aria-label="Harble Constructor home">
          <img src={`${site}/wp-content/uploads/2026/12/cropped-logo.png`} alt="Harble Constructor" />
        </a>
        <div className="navigation-area">
          <button className="mobile-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>{open ? '×' : '☰'}</button>
          <nav className={`primary-navigation ${open ? 'menu-open' : ''}`} aria-label="Primary Menu">
            <ul>{nav.map(([label, href], index) => <li key={label}><a className={(projectsActive ? index === 2 : index === 0) ? 'active' : ''} href={index === 0 ? '#/' : index === 2 ? '#/projects' : `${site}${href}`} onClick={() => setOpen(false)}>{label}</a></li>)}</ul>
          </nav>
        </div>
      </div>
    </div>
  </header>;
}

function ContactStrip() {
  return <section className="contact-strip">
    <div className="contact-number"><span className="phone" aria-hidden="true">☎</span><a href="tel:+918682856238">+91 86828 56238</a></div>
    <div className="contact-copy"><p>Looking for a reliable construction partner for your next project? Harble Constructors is here to help turn your ideas into reality. Whether you are planning a new construction project or need expert guidance, our team is ready to assist you.</p><a className="contact-button" href={`${site}/contact-us/`}>CONTACT US NOW <Arrow /></a></div>
  </section>;
}

const currentProjects = [
  {
    name: 'Yaazh', location: 'Paruthipattu',
    description: 'YAAZH by HARBLE is an exclusive boutique residential development in Paruthipattu, featuring just 3 thoughtfully designed homes, one residence per floor for enhanced privacy and exclusivity. Located near Velammal Vidhyalaya and reputed schools, it offers premium living in a well-connected neighbourhood.',
    features: [['⌂', '3 Exclusive Residences'], ['▤', 'One Residence Per Floor'], ['⌖', 'Paruthipattu'], ['◇', 'Well Connected']],
    images: ['yaazh-6.jpg', 'yaazh-7.jpg', 'yaazh-1.jpg', 'yaazh-2.jpg'],
  },
  {
    name: 'One Grande', location: 'Ayanambakkam',
    description: 'Discover a more exclusive way of living at ONE GRANDE, an intimate residential address in Ayanambakkam. With a single residence on each floor across three levels, it brings together personal space, a connected neighbourhood and convenient access to Aachi Global School and other prominent educational institutions.',
    features: [['⌂', '3 Exclusive Homes'], ['▤', 'One Home Per Floor'], ['⌖', 'Ayanambakkam'], ['◇', 'Close to Schools']],
    images: ['one-grande-1.jpg', 'one-grande-2.jpg', 'one-grande-3.jpg'],
  },
];

function ProjectGallery({ project }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = project.images.length;
  const move = (step) => setImageIndex(index => (index + step + count) % count);
  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => setImageIndex(index => (index + 1) % count), 4500);
    return () => window.clearInterval(timer);
  }, [paused, count, imageIndex]);
  return <div className="project-gallery" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    {project.images.map((image, index) => <img key={image} className={`current-project-image ${image === 'yaazh-1.jpg' || image === 'yaazh-2.jpg' ? 'floor-plan' : ''} ${index === imageIndex ? 'is-visible' : ''}`} src={`/images/${image}`} alt={index === imageIndex ? `${project.name} project view ${index + 1}` : ''} aria-hidden={index !== imageIndex} />)}
    <button className="gallery-prev" type="button" onClick={() => move(-1)} aria-label="Previous picture"><span aria-hidden="true">‹</span></button>
    <button className="gallery-next" type="button" onClick={() => move(1)} aria-label="Next picture"><span aria-hidden="true">›</span></button>
    <div className="gallery-dots">{project.images.map((image, index) => <button key={image} type="button" className={index === imageIndex ? 'selected' : ''} aria-label={`Show picture ${index + 1}`} aria-pressed={index === imageIndex} onClick={() => setImageIndex(index)} />)}</div>
  </div>;
}

function CurrentProject() {
  const [projectIndex, setProjectIndex] = useState(0);
  const project = currentProjects[projectIndex];
  const moveProject = (step) => setProjectIndex(index => (index + step + currentProjects.length) % currentProjects.length);
  return <section className="current-project" aria-labelledby="current-project-title">
    <div className="current-project-inner">
      <div className="current-project-copy">
        <div className="current-project-label">OUR CURRENT PROJECT</div>
        <div className="project-details" key={project.name}>
        <h2 id="current-project-title"><a className="current-title-link" href={`#/current/${ongoingProjects[projectIndex].slug}`}>{project.name}</a> <span>BY HARBLE</span></h2>
        <p>{project.description}</p>
        <div className="current-project-features">
          {project.features.map(([icon, label]) => <div key={label}><span aria-hidden="true">{icon}</span>{label}</div>)}
        </div>
        <div className="current-project-actions">
          <a className="project-view" href={`#/current/${ongoingProjects[projectIndex].slug}`}>View Project <Arrow /></a>
          <a className="project-enquire" href={`${site}/contact-us/`}>Enquire Now <Arrow /></a>
          <a className="project-whatsapp" href="https://wa.me/918682856238" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
        </div>
      </div>
      <ProjectGallery key={project.name} project={project} />
    </div>
    <div className="project-switcher" aria-label="Project navigation">
      <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project">←</button>
      <button type="button" onClick={() => moveProject(1)} aria-label="Next project">→</button>
    </div>
  </section>;
}

function About() {
  return <section className="about-section">
    <div className="about-image"><img src={`${site}/wp-content/uploads/2026/12/q4.jpg`} alt="" /></div>
    <div className="about-copy"><h3>Building Spaces. Creating Lifestyles. Shaping Tomorrow.</h3><p>At Harble Constructors, we believe that exceptional spaces are more than just structures — they are the foundation of better living. We are a real estate development and construction company committed to creating thoughtfully designed residential spaces that bring together architectural excellence, superior construction quality and contemporary living. From identifying</p><a className="about-button" href={`${site}/welcome-to-our-company/`}>About Us</a></div>
  </section>;
}

const cards = [
  ['vision', 'Our Vision', 'To be a trusted name in the construction and real estate industry by creating exceptional spaces that enhance the way people live and work. We aspire to shape communities through innovative design, quality development and sustainable practices.'],
  ['mission', 'Our Mission', 'To deliver thoughtfully planned and well-crafted residential and commercial spaces through professional execution, transparent practices and customer-focused service. We strive to exceed expectations at every stage of development.'],
  ['philosophy', 'Our Philosophy', 'We believe that exceptional spaces are more than structures. They are the foundation of better living. Our philosophy is built on integrity, attention to detail, superior workmanship and a commitment to creating lasting value for our customers.'],
];

function ProjectsAndValues() {
  return <>
    <section className="projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <h2 id="projects-title">Our Projects</h2>
      </div>
      <div className="project-grid">
        {completedProjects.map(project => <article className="project" key={project.slug}>
          <a className="project-tile-link" href={`#/projects/${project.slug}`}>
          <img src={projectImage(project, 0)} alt="" />
          <div className="project-caption"><h3>{project.name}</h3><span>{project.location}</span></div>
          </a>
        </article>)}
      </div>
    </section>
  </>;
}

function Footer() {
  return <footer className="harble-footer"><div className="footer-container"><div className="footer-grid"><div><h3>About Harble Constructors</h3><p>Harble Constructors is a real estate development and construction company committed to creating thoughtfully designed residential spaces.</p><p>We focus on architectural excellence, superior construction quality and contemporary living.</p></div><div><h3>Quick Links</h3><ul><li><a href={`${site}/`}>Home</a></li><li><a href={`${site}/about-us/`}>About Us</a></li><li><a href={`${site}/services/`}>Our Services</a></li><li><a href={`${site}/projects/`}>Our Projects</a></li><li><a href={`${site}/contact-us/`}>Contact Us</a></li></ul></div><div><h3>Our Services</h3><ul>{['Residential Development', 'Architectural Design', 'Building Construction', 'Interior Detailing', 'Property Development'].map(item => <li key={item}><a href={`${site}/services/`}>{item}</a></li>)}</ul></div><div className="footer-contact"><h3>Contact Us</h3><p>Looking to build your dream home or explore a real estate development opportunity?</p><p>Get in touch with our team to discuss your requirements and take the next step.</p><a className="footer-cta" href={`${site}/contact-us/`}>Get In Touch</a></div></div><div className="footer-bottom"><p>© 2026 Harble Constructor. All Rights Reserved.</p></div></div></footer>;
}

function App() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const onRoute = () => { setRoute(window.location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onRoute);
    return () => window.removeEventListener('hashchange', onRoute);
  }, []);
  const project = completedProjects.find(item => route === `#/projects/${item.slug}`)
    || ongoingProjects.find(item => route === `#/current/${item.slug}`);
  const projectsPage = route === '#/projects';
  return <><Header projectsActive={!!project || projectsPage} />
    {project ? <ProjectDetail key={project.slug} project={project} contactUrl={`${site}/contact-us/`} />
      : projectsPage ? <main className="projects-page"><ProjectsAndValues /></main>
      : <main><section className="hero"><video autoPlay muted playsInline src={`${site}/wp-content/uploads/2026/12/vidssave.com-Skyscraper-Building-City-Urban-4K-Free-HD-Stock-Footage-No-Copyright-Skyscraper-Building-sky-720P.mp4`} /></section><CurrentProject /><ProjectsAndValues /></main>}
    {!project && <Footer />}</>;
}

createRoot(document.getElementById('root')).render(<App />);
