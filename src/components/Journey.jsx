import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, GraduationCap, BookOpen, BriefcaseBusiness } from 'lucide-react';
import { experience, qaTraining, education, orderedCertifications } from '../data/portfolio';
import { useMotionEnabled } from '../motion';
import CertificateGallery from './CertificateGallery';

function ExpandableEntry({ item, id, open, onToggle, animate }) {
  const expanded = open === id;
  return (
    <div className="experience-item" key={id}>
      <button type="button" className="experience-trigger" onClick={onToggle} aria-expanded={expanded}>
        <time>{item.period.toUpperCase()}</time>
        <span><strong>{item.role} · {item.company}</strong><small>{item.place}</small></span>
        {expanded ? <Minus /> : <Plus />}
      </button>
      {animate ? (
        <AnimatePresence initial={false}>
          {expanded && <motion.div className="experience-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }}>
            <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </motion.div>}
        </AnimatePresence>
      ) : expanded ? (
        <div className="experience-detail"><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
      ) : null}
    </div>
  );
}

export default function Journey() {
  const motionOn = useMotionEnabled();
  const prefersReduced = useReducedMotion();
  const animateSection = motionOn && !prefersReduced;
  const [openExperience, setOpenExperience] = useState('experience-0');
  const [openTraining, setOpenTraining] = useState('training-0');
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 78%', 'end 22%'] });
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section journey-section" id="journey">
      <div className="section-head">
        <div><p className="eyebrow">03 / THE JOURNEY</p><h2>KEEP TESTING. KEEP <span>IMPROVING.</span></h2></div>
        <span className="eyebrow">CAREER · TRAINING · EDUCATION</span>
      </div>

      <div className="journey-grid">
        <div className="journey-career-column">
          <section className="journey-subsection professional-experience" aria-labelledby="experience-heading">
            <div className="journey-subsection-heading">
              <p className="eyebrow">01 / CAREER HISTORY</p>
              <h3 id="experience-heading"><BriefcaseBusiness size={17}/> PROFESSIONAL <span>EXPERIENCE</span></h3>
              <p>Professional roles and responsibilities across application support and software quality assurance.</p>
            </div>
            <div className="experience-timeline" ref={timelineRef}>
              <div className="experience-timeline-progress" aria-hidden="true">
                <motion.span style={{ scaleY: animateSection ? lineProgress : 0 }} />
              </div>
              <div className="experience-list">
                {experience.map((item, index) => (
                  <ExpandableEntry
                    key={`experience-${index}`}
                    id={`experience-${index}`}
                    item={item}
                    open={openExperience}
                    onToggle={() => setOpenExperience((current) => current === `experience-${index}` ? '' : `experience-${index}`)}
                    animate={animateSection}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="journey-subsection training-subsection" aria-labelledby="training-heading">
            <div className="journey-subsection-heading">
              <p className="eyebrow">02 / PROFESSIONAL DEVELOPMENT</p>
              <h3 id="training-heading"><BookOpen size={17}/> QA <span>TRAINING</span></h3>
              <p>Practical software testing training and hands-on exposure to QA tools and methodologies.</p>
            </div>
            <div className="training-list">
              {qaTraining.map((item, index) => (
                <ExpandableEntry
                  key={`training-${index}`}
                  id={`training-${index}`}
                  item={item}
                  open={openTraining}
                  onToggle={() => setOpenTraining((current) => current === `training-${index}` ? '' : `training-${index}`)}
                  animate={animateSection}
                />
              ))}
            </div>
          </section>
        </div>

        <aside className="cert-panel">
          <p className="eyebrow">CERTIFIED</p>
          <h3>TESTED.<br /><span>CERTIFIED.</span></h3>
          <div className="cert-list">
            {orderedCertifications.slice(0, 7).map((item, index) => (
              <a className="cert-row" key={`${item.name}-${item.issuer}`} href="#credentials" title="View certificate image in the credential archive">
                <b>{String(index + 1).padStart(2, '0')}</b>
                <div><strong>{item.name}</strong><small>{item.issuer} · {item.date}</small></div>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <a href="#credentials" className="text-link cert-more-link">VIEW ALL {orderedCertifications.length} CREDENTIALS <ArrowUpRight size={14} /></a>
        </aside>
      </div>

      <section className="education-section" aria-labelledby="education-heading">
        <div className="education-section-heading">
          <div>
            <p className="eyebrow">03 / ACADEMIC BACKGROUND</p>
            <h3 id="education-heading"><GraduationCap size={19}/> <span>EDUCATION</span></h3>
          </div>
          <p>Academic foundation in Electronics & Communication Engineering.</p>
        </div>
        <div className="education-grid">
          {education.map((item, index) => (
            <article className="education-card" key={item.school}>
              <div className="education-card-top">
                <span className="education-index">0{index + 1}</span>
                <span className="education-period">{item.period}</span>
              </div>
              <h4>{item.school}</h4>
              <p>{item.degree}</p>
              <div className="education-card-meta">
                <span>{item.place}</span>
                <strong>{item.score}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CertificateGallery />
    </section>
  );
}
