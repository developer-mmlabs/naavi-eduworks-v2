import { CircleArrowRight, FlagTriangleRight, Layers, Network, School, Sprout, Users } from 'lucide-react'
import { Hero, Banner, Features, Photo } from './Design'

export const areas = [
  ['development',Users,'Professional Development','Teacher training, ongoing capacity building and professional learning programmes.',179,508],
  ['consulting',School,'School Consulting','Strategic and operational support to strengthen teaching, learning and overall school effectiveness.',453,508],
  ['setup',Layers,'School Setup & Design','End-to-end support to conceptualise, plan and establish new schools.',726,508],
  ['curriculum',Sprout,'Curriculum & Learning Design','Design of engaging, contextual and child-centred curricula and learning experiences.',185,688],
  ['leadership',FlagTriangleRight,'Leadership Development','Learning programmes for school leaders to build vision, capacity and purposeful change.',448,688],
  ['support',Network,'Related School Support','Specialised support in assessment, inclusion, wellbeing, parent engagement and more.',731,688]
] as const

export default function Services(){
  return <>
    <Hero sheet="services" label="Our Services" title="Professional Development & School Consulting">
      <p>End-to-end support for educators and schools — from building teacher capacity to designing learning experiences and creating future-ready schools.</p>
    </Hero>
    <section className="areas">
      <div className="eyebrow">What We Offer</div><h2>Our Service Areas</h2>
      <div>{areas.map(([id,Icon,title,copy,x,y])=><article id={id} key={id}>
        <span className="symbol"><Icon/></span><h3>{title}</h3><p>{copy}</p>
        <Photo sheet="services" box={[x,y,98,y===508?149:154]}/>
      </article>)}</div>
    </section>
    <section className="methods">
      <Photo sheet="services" box={[6,873,325,216]}/>
      <div><div className="eyebrow">Our Approach</div><h2>Collaborative. Practical. Impactful.</h2>
        <Features className="colored" items={[[Sprout,'Grounded in Practice','Real classrooms. Real solutions.'],[Users,'People Centred','For educators, leaders and learning communities.'],[Layers,'Tailored and Contextual',"Designed for your school’s unique needs and goals."],[CircleArrowRight,'Sustainable Impact','Builds long-term capacity and independence.']]}/>
      </div>
    </section>
    <Banner title="Let’s Build Stronger Learning Communities" action="Enquire Now">Talk to us about teacher development, school growth or a new school setup.</Banner>
  </>
}
