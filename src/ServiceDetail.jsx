const serviceImages = '/images/services/';

export const servicePages = [
  {
    slug: 'pile-foundation', name: 'Pile Foundation', image: 'foundation.jpg', icon: 'foundation',
    subtitle: 'Strong Foundations for Long-Lasting Structures',
    description: 'We provide pile foundation solutions for residential, commercial and industrial projects across Chennai and Tamil Nadu, specialising in tractor piling and manual piling.',
    offeringsTitle: 'Our Pile Foundation Services',
    offerings: [
      { name: 'Tractor Piling', image: 'foundation.jpg', description: 'Mechanised piling using tractor-mounted rigs for efficient foundation work where site access allows.', points: ['Faster execution', 'Suitable for medium to large projects'] },
      { name: 'Manual Piling', image: 'management.jpg', description: 'Manual piling for sites with limited access or smaller loads, planned around the requirements of the site.', points: ['Suitable for restricted sites', 'Cost-effective solution'] },
    ],
    featuresTitle: 'Key Highlights',
    features: ['Strong & stable foundation', 'Experienced execution team', 'Efficient equipment', 'Chennai & Tamil Nadu'],
    reasonsTitle: 'Why Choose Harble?',
    reasons: ['Site-specific foundation solutions', 'Timely project execution', 'Safety and quality focus', 'Support from planning to execution'],
    cta: 'Get a Pile Foundation Consultation', ctaText: 'Discuss your project needs with our team.',
  },
  {
    slug: 'project-management', name: 'Project Management Consultancy', image: 'planning.jpg', icon: 'management',
    subtitle: 'End-to-End Project Delivery, On Time & On Budget',
    description: 'We provide Project Management Consultancy for residential, commercial and industrial projects, supporting quality, cost control and timely completion.',
    offeringsTitle: 'Our PMC Services',
    features: ['Project planning & scheduling', 'Cost management & budget control', 'Construction management', 'Quality assurance', 'Vendor & contract management', 'Progress monitoring & reporting', 'Handover & closeout'],
    reasonsTitle: 'Why Choose Our PMC?',
    reasons: ['Single point of accountability', 'Optimised cost and resource use', 'Quality and safety focus', 'Transparent project updates'],
    supportingImage: 'management.jpg',
    cta: 'Plan, Manage and Deliver Your Project with Us', ctaText: 'Partner with Harble for professional PMC services.',
  },
  {
    slug: 'interior-design', name: 'Interior Design', image: 'interior.jpg', icon: 'interior',
    subtitle: 'Thoughtful Spaces for Living & Working',
    description: 'We deliver interior design and execution solutions for residential and office spaces, combining functionality, aesthetics and lasting quality.',
    offeringsTitle: 'Our Interior Services',
    offerings: [
      { name: 'Residential Interiors', image: 'bedroom.jpg', description: 'Personalised, functional interiors for homes, from space planning to complete execution.' },
      { name: 'Office Interiors', image: 'office.jpg', description: 'Modern workspace designs that support productivity, collaboration and brand identity.' },
    ],
    featuresTitle: 'Our Interior Solutions',
    features: ['Space planning & design', 'Furniture & joinery', 'Lighting solutions', 'False ceiling & partitions', 'Material & finish selection', 'Modular kitchens', 'Wardrobes & storage', 'End-to-end execution'],
    reasonsTitle: 'Why Choose Harble?',
    reasons: ['Customised designs for your space', 'Turnkey interior execution', 'Quality materials and workmanship', 'Transparent project process', 'Dedicated design and management support'],
    cta: 'Let’s Design Your Space', ctaText: 'Get a consultation for your home or office.',
  },
];

export default function ServiceDetail({ service, contactUrl }) {
  return <main className="service-detail-page">
    <div className="service-detail-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a><span>›</span><a href="#/services">Services</a><span>›</span><span>{service.name}</span>
      </nav>
      <nav className="service-page-nav" aria-label="Service pages">
        {servicePages.map(item => <a key={item.slug} href={`#/services/${item.slug}`} aria-current={item.slug === service.slug ? 'page' : undefined}>{item.name}</a>)}
      </nav>
      <section className="service-detail-hero">
        <div>
          <div className="detail-eyebrow">OUR SERVICE</div>
          <h1 className={service.slug === 'project-management' ? 'service-management-title' : undefined}>{service.slug === 'project-management' ? <>Project Management<br />Consultancy</> : service.name}</h1>
          <h2>{service.subtitle}</h2>
          <p>{service.description}</p>
          {service.slug === 'pile-foundation' && <div className="justdial-banner" aria-label="Best Rated Service from Justdial">
            <svg className="justdial-laurel" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M21 42C7 37 4 22 11 9M27 42C41 37 44 22 37 9M10 15l-4-4m3 10-5-3m7 10-6-2m9 8-6-1m11 6-6 1M38 15l4-4m-3 10 5-3m-7 10 6-2m-9 8 6-1m-11 6 6 1" />
              <path d="m24 13 2.8 6.4 7 .7-5.3 4.7 1.6 7-6.1-3.6-6.1 3.6 1.6-7-5.3-4.7 7-.7z" fill="currentColor" stroke="none" />
            </svg>
            <div><span>Best Rated Service from</span><strong>Justdial</strong></div>
            <span className="justdial-stars" aria-hidden="true">★★★★★</span>
          </div>}
        </div>
        <img src={serviceImages + service.image} alt={service.name} />
      </section>
      <section className="service-offerings">
        <h2>{service.offeringsTitle}</h2>
        {service.offerings && <div className="service-offering-grid">{service.offerings.map(item => <article className="service-offering" key={item.name}>
          <img src={serviceImages + item.image} alt="" />
          <div><h3>{item.name}</h3><p>{item.description}</p>
            {item.points && <ul className="service-checks">{item.points.map(point => <li key={point}>{point}</li>)}</ul>}
          </div>
        </article>)}</div>}
        {!service.offerings && <div className="service-feature-strip">{service.features.map((feature, i) => <div key={feature}><span aria-hidden="true">{['▤', '◇', '⌂', '✓', '♧', '▥', '↗'][i]}</span>{feature}</div>)}</div>}
      </section>
      <div className="service-detail-bottom">
        {service.supportingImage
          ? <img className="service-supporting-image" src={serviceImages + service.supportingImage} alt="Construction project management" />
          : <section><h2>{service.featuresTitle}</h2><div className="service-feature-strip">{service.features.map((feature, i) => <div key={feature}><span aria-hidden="true">{['◇', '⌂', '✧', '▤', '▧', '▥', '▦', '✓'][i]}</span>{feature}</div>)}</div></section>}
        <section><h2>{service.reasonsTitle}</h2><ul className="service-checks">{service.reasons.map(reason => <li key={reason}>{reason}</li>)}</ul></section>
      </div>
    </div>
    <section className="service-cta">
      <div><h2>{service.cta}</h2><p>{service.ctaText}</p></div>
      <div className="service-cta-actions">
        <a href={contactUrl}>Enquire Now →</a>
        <a href="https://wa.me/918682856238" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
      </div>
    </section>
  </main>;
}
