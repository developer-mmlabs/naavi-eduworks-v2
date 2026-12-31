import { GraduationCap, Layers, Network, School, Sprout, Users, Sparkles } from 'lucide-react'
import { ServiceCards } from './Services'
import { Hero, Action, Banner, Features, Photo } from './Design'

export default function Home(){
  return <>
    <Hero sheet="home" title={<>Empowering Educators.<br/>Building Better Schools.</>}>
      <p>Teacher training, professional development and end-to-end school consulting to create purposeful, future-ready learning environments.</p>
      <Action to="/services/">Explore Our Services</Action>
    </Hero>
    <ServiceCards/>
    <section id="approach">
      <div className="intro"><div><small>Our Approach</small><h2>From Practice<br/>to Lasting Impact</h2></div>
        <p>We work alongside educators and school leaders to build strong practices, thoughtful learning environments and effective, sustainable schools.</p>
      </div>
      <Features className="tiles horizontal" items={[[Sprout,'Learner-Centred','Children at the heart of every decision'],[Layers,'Practice-Based','Grounded, relevant and actionable'],[Users,'Collaborative','Working alongside school teams'],[Sparkles,'Sustainable','Building long-term capacity and impact']]}/>
    </section>
    <section className="partners">
      <Photo sheet="home" box={[19,919,368,238]}/>
      <div><small>Who We Work With</small><h2>Partnering Across<br/>the Education Ecosystem</h2>
        <Features items={[[Users,'Schools'],[GraduationCap,'Educators'],[School,'School Founders'],[Network,'Education Teams']]}/>
      </div>
    </section>
    <Banner title={<>Let’s Build<br/>Better Learning Together.</>}/>
  </>
}
