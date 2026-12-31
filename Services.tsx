import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Action, Photo } from './Design'

const services = [
  { title: 'Professional Development', copy: 'Purposeful, practice-based learning for teachers, leaders and school teams.', icon: 64, photo: 36, to: '/services/professional-development/' },
  { title: 'School Advisory', copy: 'Strategic and end-to-end support for school setup, development and ongoing improvement.', icon: 376, photo: 346 },
  { title: 'Learning Space Design', copy: 'Thoughtful, child-centred and sustainable learning environments that enable curiosity and belonging.', icon: 676, photo: 652 },
  { title: 'Research & Innovation', copy: 'Inquiry, research and design thinking to explore, test and scale meaningful practices in education.', icon: 984, photo: 958 }
]

const learningAreas = [
  { title: 'Teacher Training', copy: 'Build strong pedagogical understanding, practical classroom strategies and reflective practice.', icon: 65 },
  { title: 'Leadership Development', copy: 'Empower school leaders to drive vision, nurture teams and lead sustainable change.', icon: 374 },
  { title: 'Workshops', copy: 'Focused, hands-on learning experiences on contemporary themes in education.', icon: 677 },
  { title: 'Continuous Professional Learning', copy: 'Ongoing learning journeys through structured programmes, cohorts and learning communities.', icon: 983 }
]

export function ServiceCards() {
  return <section className="service-grid" aria-label="Our services">
    {services.map(({ title, copy, icon, photo, to }) =>
      <article key={title}>
        <Photo className="service-icon" sheet="services" box={[icon, 401, 94, 69]}/>
        <h2>{to ? <Link to={to}>{title}<ArrowRight className="service-arrow"/></Link> : title}</h2>
        <p>{copy}</p>
        <Photo className="service-picture" sheet="services" box={[photo, 662, 289, 167]}/>
      </article>
    )}
  </section>
}

export default function Services() {
  return <>
    <section className="service-intro">
      <div>
        <small>Our Services</small>
        <h1>Supporting Educators, Schools and Learning Spaces</h1>
        <p>A comprehensive suite of services to develop people, strengthen institutions and design meaningful learning experiences.</p>
      </div>
      <Photo sheet="services" box={[600, 87, 680, 279]} alt="Tree-lined school courtyard"/>
    </section>
    <ServiceCards/>
  </>
}

export function ProfessionalDevelopment() {
  return <>
    <section className="service-intro development">
      <div>
        <small>Professional Development</small>
        <h1>Developing educators.<br/>Transforming schools.</h1>
        <p>Purposeful, practice-based professional learning that builds confident educators, effective leaders and thriving, future-ready schools.</p>
        <Action to="/workshops/">Explore Programmes</Action>
      </div>
      <Photo sheet="development" box={[517, 89, 763, 399]} alt="Educators taking part in a group discussion"/>
    </section>
    <section className="service-grid learning" aria-label="Professional development areas">
      {learningAreas.map(({ title, copy, icon }) =>
        <article key={title}>
          <Photo className="service-icon" sheet="development" box={[icon, 540, 105, 75]}/>
          <h2>{title}</h2>
          <p>{copy}</p>
        </article>
      )}
    </section>
  </>
}
