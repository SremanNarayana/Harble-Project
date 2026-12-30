import { useEffect, useRef, useState } from 'react';
import { projectImage } from './projectDetails';

function DetailSlider({ project, images, label, onOpen }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;
  const move = step => setIndex(i => (i + step + count) % count);
  useEffect(() => {
    if (paused || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 4500);
    return () => window.clearInterval(timer);
  }, [paused, count, index]);
  return <div className={`detail-slider ${label === 'Floor plan' ? 'floor-plan-slider' : label === 'Project photo' ? 'project-photo-slider' : ''}`} aria-label={label} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    onFocus={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(true); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="detail-slide-images">
      {images.map((image, i) => <img key={image} className={i === index ? 'visible' : ''} src={projectImage(project, image)} alt={i === index ? label + ' ' + (i + 1) : ''} aria-hidden={i !== index} />)}
      <button className="slide-enlarge" type="button" aria-label={'Enlarge ' + label} onClick={() => onOpen(images, index, label)} />
    </div>
    <div className="detail-slide-controls">
      <button type="button" onClick={() => move(-1)} aria-label={'Previous ' + label}>‹</button>
      <div className="slide-indicators">{images.map((image, i) => <button type="button" key={image} className={i === index ? 'selected' : ''} onClick={() => setIndex(i)} aria-label={'Show ' + label + ' ' + (i + 1)} aria-pressed={i === index} />)}</div>
      <button type="button" onClick={() => move(1)} aria-label={'Next ' + label}>›</button>
    </div>
  </div>;
}

export default function ProjectDetail({ project, contactUrl }) {
  const [zoom, setZoom] = useState({ images: [], index: 0, label: '' });
  const dialog = useRef(null);
  function openImage(images, index, label) {
    setZoom({ images, index, label });
    dialog.current?.showModal();
  }
  function moveZoom(step) {
    setZoom(current => ({
      ...current,
      index: (current.index + step + current.images.length) % current.images.length,
    }));
  }
  return <main className="detail-page">
    <div className="detail-container">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a><span>›</span>{project.kind === 'current' ? <span>Ongoing Projects</span> : <a href="#/projects">Completed Projects</a>}<span>›</span><span>{project.name}</span>
      </nav>
      <section className="detail-intro">
        <div className="detail-copy">
          <div className="detail-eyebrow">RESIDENTIAL APARTMENTS</div>
          <h1>{project.name}</h1>
          <p className="detail-location">⌖ {project.location}, Chennai</p>
          <p className="detail-description">{project.description}</p>
          <div className="detail-facts">{project.facts.map(fact => <span key={fact}>{fact}</span>)}</div>
        </div>
        <DetailSlider project={project} images={project.photos} label="Project photo" onOpen={openImage} />
      </section>
      <div className="detail-columns">
        <section>
          <h2>Project Highlights</h2>
          <ul className="detail-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2>{project.plans.length ? 'Floor Plans' : 'Building Elevations'}</h2>
          <DetailSlider project={project} images={project.plans.length ? project.plans : project.photos} label={project.plans.length ? 'Floor plan' : 'Building elevation'} onOpen={openImage} />
        </section>
        <section>
          <h2>Pricing</h2>
          <div className="detail-pricing"><strong>{project.name}</strong>
            {project.kind === 'current'
              ? <p>Contact our team for pricing and availability.</p>
              : <p className="sold-out-label">Sold Out</p>}
          </div>
          <h2>Location &amp; Connectivity</h2>
          <p>Located in {project.location}, Chennai.</p>
          <a className="detail-enquire" href={contactUrl}>Enquire Now →</a>
        </section>
      </div>
    </div>
    <dialog ref={dialog} className="image-dialog" aria-label="Enlarged project images"
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          moveZoom(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="zoom-view">
        <button className="zoom-close" type="button" onClick={() => dialog.current.close()} aria-label="Close image">×</button>
        {zoom.images.length > 0 && <>
          <img src={projectImage(project, zoom.images[zoom.index])} alt={project.name + ' ' + zoom.label + ' ' + (zoom.index + 1)} />
          <div className="zoom-controls">
          {zoom.images.length > 1 && <>
            <button className="zoom-prev" type="button" onClick={() => moveZoom(-1)} aria-label="Previous image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
            </button>
            <div className="zoom-count" aria-live="polite">{zoom.index + 1} / {zoom.images.length}</div>
            <button className="zoom-next" type="button" onClick={() => moveZoom(1)} aria-label="Next image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
            </button>
          </>}
          {zoom.images.length === 1 && <div className="zoom-count">1 / 1</div>}
          </div>
        </>}
      </div>
    </dialog>
  </main>;
}
