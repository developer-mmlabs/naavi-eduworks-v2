import { Layers, Sparkles, Sprout, Users } from 'lucide-react'
import { Hero, Banner, Features, Photo } from './Design'

const team = [
  [43,'Mary Ouseph','Academic Director','A seasoned educationist and teacher educator with extensive experience in curriculum, professional development and school support. She leads the development and delivery of our teacher training and learning programmes.'],
  [311,'Suhas Prasad','Founder Director','An architect and technology management professional with a strong interest in education and learning ecosystems. He brings a strategic and design-led perspective to building and supporting schools.'],
  [578,'Dhanusha Ganakal Sreekantaiah','Founder & Managing Director','An architect and education entrepreneur with a deep interest in learning spaces, child development and school design. She leads the vision and overall direction of Naavi EduWorks.']
] as const

export default function About(){
  return <>
    <Hero sheet="about" label="About Us" title="A Dedicated Partner in Education">
      <p>Naavi EduWorks is an education consulting and professional development company that partners with educators and schools to build inspiring learning environments, capable educators and future-ready schools.</p>
    </Hero>
    <section className="purpose"><h2>Our Purpose</h2><p>To empower educators and schools through meaningful professional learning and end-to-end support, so that every learner can thrive.</p><div className="circles"/></section>
    <section className="values"><h2>What We Stand For</h2>
      <Features className="colored" items={[[Sprout,'Learner-Centred','Children and learning at the heart'],[Layers,'Practice-Based','Grounded, relevant and actionable'],[Users,'Collaborative','Working alongside educators and schools'],[Sparkles,'Sustainable','Building lasting capacity and impact']]}/>
    </section>
    <section className="team">
      <div className="eyebrow">Our Team</div>
      <h2>The People Behind Naavi EduWorks</h2>
      <p>A team of educators and school builders, united by a shared passion for purposeful, meaningful education.</p>
      <div>{team.map(([x,name,role,bio])=><article key={name}>
        <Photo sheet="about" box={[x,750,232,175]} alt={name}/>
        <h3>{name}</h3><div className="eyebrow">{role}</div><p>{bio}</p>
      </article>)}</div>
    </section>
    <Banner title="Partner With Us">Let’s build stronger educators, learning spaces and schools together.</Banner>
  </>
}
