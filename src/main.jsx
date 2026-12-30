import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { completedProjects, ongoingProjects, projectImage } from './projectDetails';
import ProjectDetail from './ProjectDetail';
import ServiceDetail, { servicePages } from './ServiceDetail';

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;
const enquiryRecipient = 'harbleconstructors@gmail.com';

function sendEnquiryEmail(event, subject, fieldLabels) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const body = fieldLabels.map(([key, label]) => `${label}: ${formData.get(key) || '—'}`).join('\n');
  const composeUrl = new URL('https://mail.google.com/mail/');
  composeUrl.searchParams.set('view', 'cm');
  composeUrl.searchParams.set('fs', '1');
  composeUrl.searchParams.set('to', enquiryRecipient);
  composeUrl.searchParams.set('su', subject);
  composeUrl.searchParams.set('body', body);
  window.location.assign(composeUrl.toString());
}

function VisionIcon({ type }) {
  if (type === 'vision') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;
  if (type === 'mission') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /><path d="M16 8l5-5" /><path d="M17 3h4v4" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.5 14.5A7 7 0 1 1 15.5 14.5C14.5 15.3 14 16 14 18h-4c0-2-.5-2.7-1.5-3.5z" /><path d="M12 2v2" /><path d="M4.9 5l1.4 1.4" /><path d="M19.1 5l-1.4 1.4" /></svg>;
}

function BuildingIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-5h6v5" /><path d="M9 9h.01M15 9h.01M9 12h.01M15 12h.01" /></svg>;
}

function Header({ projectsActive, servicesActive, activePage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);
  useEffect(() => {
    const closeOnEscape = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  const nav = [
    ['Home', '#/'], ['Projects', '#/projects'], ['Services', '#/services'],
    ['Joint Ventures', '#/joint-ventures'], ['About Us', '#/about-us'], ['Contact Us', '#/contact-us'],
  ];
  const activeLabel = activePage || (servicesActive ? 'Services' : projectsActive ? 'Projects' : 'Home');
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="propleaf-header">
      <div className="header-inner">
        <a className="logo-box" href="#/" aria-label="Harble Constructor home">
          <img src="/images/harble-logo.png" alt="Harble Constructor" />
        </a>
        <div className="navigation-area">
          <button className="mobile-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-menu" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
          <nav id="primary-menu" className={`primary-navigation ${open ? 'menu-open' : ''}`} aria-label="Primary Menu">
            <ul>{nav.map(([label, href]) => <li key={label}><a className={label === activeLabel ? 'active' : ''} aria-current={label === activeLabel ? 'page' : undefined} href={href} onClick={() => setOpen(false)}>{label}</a></li>)}</ul>
          </nav>
        </div>
      </div>
    </div>
  </header>;
}

function ContactStrip() {
  return <section className="contact-strip">
    <div className="contact-number"><span className="phone" aria-hidden="true">☎</span><a href="tel:+918682856238">+91 86828 56238</a></div>
    <div className="contact-copy"><p>Looking for a reliable construction partner for your next project? Harble Constructors is here to help turn your ideas into reality. Whether you are planning a new construction project or need expert guidance, our team is ready to assist you.</p><a className="contact-button" href="#/contact-us">CONTACT US NOW <Arrow /></a></div>
  </section>;
}

function HomeHero() {
  const slides = [
    { src: '/images/yaazh-banner.jpg', alt: 'Yaazh premium residences by Harble Constructors', href: '#/current/yaazh' },
    { src: '/images/harble-banner.jpg', alt: 'Harble Constructors developing landmarks for modern living', href: '#/projects' },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return <section className="hero hero-slider" aria-label="Featured projects">
    {slides.map((slide, index) => <a key={slide.src} className={`hero-slide ${index === active ? 'is-active' : ''}`} href={slide.href} aria-label={`Explore ${index === 0 ? 'Yaazh' : 'Harble projects'}`} aria-hidden={index !== active} tabIndex={index === active ? 0 : -1}><img src={slide.src} alt={slide.alt} /></a>) }
    <div className="hero-shade" aria-hidden="true" />
    <div className="hero-controls">
      <button className="hero-arrow" type="button" aria-label="Previous banner" onClick={() => setActive(index => (index + slides.length - 1) % slides.length)}>‹</button>
      <div className="hero-dots" aria-label="Choose banner">{slides.map((slide, index) => <button key={slide.src} type="button" className={`hero-dot ${index === active ? 'is-active' : ''}`} aria-label={`Show banner ${index + 1}`} aria-pressed={index === active} onClick={() => setActive(index)} />)}</div>
      <button className="hero-arrow" type="button" aria-label="Next banner" onClick={() => setActive(index => (index + 1) % slides.length)}>›</button>
    </div>
  </section>;
}

function CurrentProjectCard({ detail }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const photos = detail.photos.map(index => projectImage(detail, index));
  useEffect(() => {
    if (paused || photos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setImageIndex(index => (index + 1) % photos.length), 4500);
    return () => window.clearInterval(timer);
  }, [paused, photos.length]);
  return <article className="current-project-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <a href={`#/current/${detail.slug}`} className="current-card-link">
      {photos.map((src, index) => <img key={src} src={src} className={index === imageIndex ? 'visible' : ''} alt="" />)}
      <div className="current-card-caption">
        <span>{detail.location}, Chennai</span>
        <h3>{detail.name} <Arrow /></h3>
      </div>
    </a>
  </article>;
}

function CurrentProject() {
  return <section className="current-project-cards" aria-labelledby="current-projects-heading">
    <div className="current-cards-inner">
      <div className="projects-heading"><h2 id="current-projects-heading">Ongoing Projects</h2></div>
      <div className="current-cards-grid">
        {ongoingProjects.map(detail => <CurrentProjectCard key={detail.slug} detail={detail} />)}
      </div>
    </div>
  </section>;
}

function JointVenturesPage() {
  return <main className="projects-page joint-ventures-page">
    <section className="joint-ventures-form-section" aria-labelledby="joint-ventures-title">
      <h1 id="joint-ventures-title">Joint Ventures</h1>
      <form className="joint-ventures-form" onSubmit={event => sendEnquiryEmail(event, 'Joint Venture Enquiry', [
        ['name', 'Name'], ['phone', 'Phone Number'], ['email', 'Email Address'], ['location', 'Site Location'],
        ['area', 'Site Area'], ['notes', 'Notes'], ['startDate', 'Estimated Start Date'],
      ])}>
        <label>Name *<input name="name" type="text" placeholder="Enter your name" autoComplete="name" required /></label>
        <label>Phone Number *<input name="phone" type="tel" placeholder="Enter phone number" autoComplete="tel" required /></label>
        <label>Email Id *<input name="email" type="email" placeholder="Enter email address" autoComplete="email" required /></label>
        <label>Site Location *<input name="location" type="text" placeholder="Enter site location" required /></label>
        <label className="joint-ventures-wide">Site Area *<input name="area" type="text" placeholder="Example: 2400 Sq. Ft. / 5 Grounds" required /></label>
        <label className="joint-ventures-wide">Notes if any<textarea name="notes" placeholder="Enter additional details" rows="3" /></label>
        <label className="joint-ventures-wide joint-ventures-date">Estimated Start Date *<select name="startDate" defaultValue="" required><option value="" disabled>Select estimated start date</option><option>Within 3 months</option><option>3–6 months</option><option>6–12 months</option><option>More than 12 months</option></select></label>
        <button className="joint-ventures-submit" type="submit">Submit</button>
        <p className="service-enquiry-note">Gmail will open with your enquiry addressed to {enquiryRecipient}. Review it and press Send.</p>
      </form>
    </section>
  </main>;
}

function AboutPage() {
  return <main className="projects-page company-page">
    <section className="company-intro" aria-labelledby="about-title">
      <div className="company-intro-image"><img src="/images/about-harble.jpg" alt="Harble Constructors residential development" /></div>
      <div className="company-intro-copy"><span className="company-eyebrow">ABOUT HARBLE CONSTRUCTORS</span><h1 id="about-title">Building Spaces. Creating Lifestyles. Shaping Tomorrow.</h1><p>At Harble Constructors, we believe that exceptional spaces are more than structures. They are the foundation of better living. We are a real estate development and construction company committed to creating thoughtfully designed residential spaces that bring together architectural excellence, superior construction quality and contemporary living.</p></div>
    </section>
    <section className="company-values" aria-label="Our vision, mission and philosophy">{cards.map(([, title, copy]) => <article key={title}><h2>{title}</h2><p>{copy}</p></article>)}</section>
  </main>;
}

function ServiceEnquiryPage({ service }) {
  return <main className="projects-page joint-ventures-page service-enquiry-page">
    <section className="joint-ventures-form-section" aria-labelledby="service-enquiry-title">
      <span className="company-eyebrow">SERVICE ENQUIRY</span>
      <h1 id="service-enquiry-title">{service.name}</h1>
      <form className="joint-ventures-form" onSubmit={event => sendEnquiryEmail(event, `Service Enquiry - ${service.name}`, [
        ['service', 'Service'], ['name', 'Name'], ['phone', 'Phone Number'], ['email', 'Email Address'],
        ['location', 'Site Location'], ['notes', 'Notes'], ['startDate', 'Estimated Start Date'],
      ])}>
        <input type="hidden" name="service" value={service.name} />
        <label>Name *<input name="name" type="text" placeholder="Enter your name" autoComplete="name" required /></label>
        <label>Phone Number *<input name="phone" type="tel" placeholder="Enter phone number" autoComplete="tel" required /></label>
        <label>Email Id *<input name="email" type="email" placeholder="Enter email address" autoComplete="email" required /></label>
        <label>Site Location *<input name="location" type="text" placeholder="Enter site location" required /></label>
        <label className="joint-ventures-wide">Notes if any<textarea name="notes" placeholder="Enter additional details" rows="3" /></label>
        <label className="joint-ventures-wide joint-ventures-date">Estimated Start Date *<select name="startDate" defaultValue="" required><option value="" disabled>Select estimated start date</option><option>Within 3 months</option><option>3–6 months</option><option>6–12 months</option><option>More than 12 months</option></select></label>
        <button className="joint-ventures-submit" type="submit">Submit Enquiry</button>
        <p className="service-enquiry-note">Gmail will open with your enquiry addressed to {enquiryRecipient}. Review it and press Send.</p>
      </form>
    </section>
  </main>;
}

function ContactPage() {
  const mapUrl = 'https://maps.google.com/maps?q=2%20Giri%20Road%2C%20T%20Nagar%2C%20Chennai%20600017%2C%20Tamil%20Nadu%2C%20India&output=embed';
  return <main className="projects-page company-page contact-page">
    <h1 className="contact-page-title">Contact Us</h1>
    <section className="contact-layout" aria-label="Contact information and office location">
      <div className="contact-panel">
        <h2>GET IN TOUCH</h2>
        <p className="contact-panel-intro">We would love to hear from you. Contact Harble Constructors to discuss your property development, construction and joint venture requirements.</p>
        <div className="contact-detail"><span className="contact-detail-icon" aria-hidden="true">☎</span><div><h3>Phone</h3><a href="tel:+918682856238">+91 8682856238</a></div></div>
        <div className="contact-detail"><span className="contact-detail-icon" aria-hidden="true">✉</span><div><h3>Email Address</h3><a href="mailto:harbleconstructors@gmail.com">harbleconstructors@gmail.com</a></div></div>
        <div className="contact-detail"><span className="contact-detail-icon" aria-hidden="true">⌂</span><div><h3>Office Address</h3><address>2 Giri Road, T Nagar,<br />Chennai 600017,<br />Tamil Nadu, India.</address></div></div>
        <div className="contact-detail"><span className="contact-detail-icon" aria-hidden="true">◎</span><div><h3>Website</h3><a href="https://www.harbleconstructors.com" target="_blank" rel="noreferrer">www.harbleconstructors.com</a></div></div>
        <a className="contact-whatsapp" href="https://wa.me/918682856238" target="_blank" rel="noreferrer">Contact via WhatsApp</a>
      </div>
      <div className="contact-map"><iframe title="Map to Harble Constructors, 2 Giri Road, T Nagar, Chennai" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
    </section>
  </main>;
}

const cards = [
  ['vision', 'Our Vision', 'To be a trusted name in the construction and real estate industry by creating exceptional spaces that enhance the way people live and work. We aspire to shape communities through innovative design, quality development and sustainable practices.'],
  ['mission', 'Our Mission', 'To deliver thoughtfully planned and well-crafted residential and commercial spaces through professional execution, transparent practices and customer-focused service. We strive to exceed expectations at every stage of development.'],
  ['philosophy', 'Our Philosophy', 'We believe that exceptional spaces are more than structures. They are the foundation of better living. Our philosophy is built on integrity, attention to detail, superior workmanship and a commitment to creating lasting value for our customers.'],
];

function ProjectsAndValues() {
  return <>
    <CurrentProject />
    <section className="projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <h2 id="projects-title">Completed Projects</h2>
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

const services = [
  { name: 'Pile Foundation', subtitle: 'Tractor Piling & Manual Piling', image: 'foundation.jpg', icon: 'foundation' },
  { name: 'Project Management Consultancy', subtitle: '', image: 'management.jpg', icon: 'management' },
  { name: 'Interior Design', subtitle: 'Residential & Office Interiors', image: 'interior.jpg', icon: 'interior' },
];

function ServiceIcon({ type }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'foundation' && <><path d="M3 28h26M6 28V16h5v12M13 28V5h6v23M21 28V11h5v17M15 9h2M15 13h2M15 17h2" /></>}
    {type === 'management' && <><path d="M3 23h26v4H3zM6 23v-3a10 10 0 0 1 7-9M26 23v-3a10 10 0 0 0-7-9M13 18V8h6v10" /></>}
    {type === 'interior' && <><path d="M7 19v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8M7 24v4M25 24v4M7 24h18a3 3 0 0 0 3-3v-4a3 3 0 0 0-6 0v3H10v-3a3 3 0 0 0-6 0v4a3 3 0 0 0 3 3z" /></>}
  </svg>;
}

function Services() {
  return <section className="home-services" aria-labelledby="services-heading">
    <div className="services-inner">
      <h2 id="services-heading">Our Services</h2>
      <div className="services-grid">{services.map((service, index) => <a className="service-card" key={service.icon} href={`#/services/${servicePages[index].slug}`}>
        <img src={`/images/services/${service.image}`} alt="" loading="lazy" />
        <div className="service-caption">
          <span className="service-icon"><ServiceIcon type={service.icon} /></span>
          <div><h3>{service.icon === 'management' ? <>Project Management<br />Consultancy</> : service.name}</h3>{service.subtitle && <p>{service.subtitle}</p>}</div>
          <span className="service-arrow" aria-hidden="true">→</span>
        </div>
      </a>)}</div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="harble-footer"><div className="footer-container"><div className="footer-grid"><div><h3>About Harble Constructors</h3><p>Harble Constructors is a real estate development and construction company committed to creating thoughtfully designed residential spaces.</p><p>We focus on architectural excellence, superior construction quality and contemporary living.</p></div><div><h3>Quick Links</h3><ul><li><a href="#/">Home</a></li><li><a href="#/projects">Projects</a></li><li><a href="#/services">Services</a></li><li><a href="#/joint-ventures">Joint Ventures</a></li><li><a href="#/about-us">About Us</a></li><li><a href="#/contact-us">Contact Us</a></li></ul></div><div><h3>Our Services</h3><ul>{['Residential Development', 'Building Construction', 'Pile Foundation', 'Project Management Consultancy', 'Interior Design'].map(item => <li key={item}><a href={item === 'Pile Foundation' ? '#/services/pile-foundation' : item === 'Project Management Consultancy' ? '#/services/project-management' : item === 'Interior Design' ? '#/services/interior-design' : '#/services'}>{item}</a></li>)}</ul></div><div className="footer-contact"><h3>Contact Us</h3><p>Looking to build your dream home or explore a real estate development opportunity?</p><p>Get in touch with our team to discuss your requirements and take the next step.</p><a className="footer-cta" href="#/contact-us">Get In Touch</a></div></div><div className="footer-bottom"><p>© 2026 Harble Constructor. All Rights Reserved.</p></div></div></footer>;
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
  const jointVenturesPage = route === '#/joint-ventures';
  const aboutPage = route === '#/about-us';
  const contactPage = route === '#/contact-us';
  const service = servicePages.find(item => route === `#/services/${item.slug}`);
  const enquiryService = servicePages.find(item => route === `#/enquire/${item.slug}`);
  const servicesPage = route === '#/services';
  return <><Header projectsActive={!!project || projectsPage} servicesActive={!!service || servicesPage} activePage={jointVenturesPage ? 'Joint Ventures' : aboutPage ? 'About Us' : contactPage ? 'Contact Us' : enquiryService ? 'Services' : undefined} />
    {project ? <ProjectDetail key={project.slug} project={project} contactUrl="#/contact-us" />
      : service ? <ServiceDetail key={service.slug} service={service} contactUrl={`#/enquire/${service.slug}`} />
      : enquiryService ? <ServiceEnquiryPage key={enquiryService.slug} service={enquiryService} />
      : jointVenturesPage ? <JointVenturesPage />
      : aboutPage ? <AboutPage />
      : contactPage ? <ContactPage />
      : servicesPage ? <main className="projects-page"><Services /></main>
      : projectsPage ? <main className="projects-page"><ProjectsAndValues /></main>
      : <main><HomeHero /><ProjectsAndValues /><Services /></main>}
    {!project && !service && <Footer />}</>;
}

createRoot(document.getElementById('root')).render(<App />);
