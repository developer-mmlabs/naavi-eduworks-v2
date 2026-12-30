import { ArrowRight, BriefcaseBusiness, CalendarDays, CirclePlay, Clock, Compass, Layers, Lightbulb, Mail, MapPin, Settings, Sprout, Target, User, Users } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Action, Banner, Features, Hero, Photo, type Item } from './Design'

const workshops = [
  [32,'Early Years Education','From Teaching to Facilitating','Building inquiry-led, child-centred classrooms in the early years.'],
  [437,'Pedagogical Practice','The Reflective Educator','Observation, documentation and reflective practice for deeper learning.']
] as const

const tabs = [
  [CalendarDays,'Upcoming Workshops','#upcoming'],
  [Layers,'Professional Programmes','#programmes'],
  [Users,'School-based Training','#training'],
  [CirclePlay,'Past Workshops','#past']
] as const

export default function Workshops(){
  const {hash,state} = useLocation()
  const view = hash==='#contact' ? state?.view : hash
  if(view==='#programmes') return <Programmes/>
  if(view==='#leadership') return <Leadership/>
  return <>
    <Hero sheet="workshops" label="Workshops & Programmes" title="Professional Learning for Educators">
      <p>Practical, inspiring and research-informed workshops and programmes that strengthen teaching, learning and school practice.</p>
      <Action to="#upcoming">Explore Upcoming Workshops</Action>
    </Hero>
    <section className="tabs">
      {tabs.map(([Icon,label,url])=><Link key={url} className={(view || '#upcoming')===url?'active':''} to={url}><Icon/>{label}</Link>)}
    </section>
    {view==='#past'?<section id="past"><h2>Past Workshops</h2><p>No past workshops are listed yet.</p></section>:
    <section id="upcoming"><h2>Upcoming Workshops</h2><p>Hands-on, engaging workshops for educators and school teams.</p>
      <div className="events">{workshops.map(([x,category,title,copy])=>
        <Link key={title} to="#contact" state={{subject:title,view}}>
          <Photo sheet="workshops" box={[x,538,382,161]}/>
          <div><small>{category}</small><h3>{title}</h3><p>{copy}</p>
            <div className="date"><CalendarDays/>To be announced <MapPin/>Bengaluru <ArrowRight className="round"/></div>
          </div>
        </Link>)}</div>
    </section>}
    <section id="resources"><h2>Our Programme Focus</h2><p>A growing suite of workshops and learning programmes across key areas of school education.</p>
      <Features className="tiles" items={[[Sprout,'Early Years Practice'],[Layers,'Inquiry & Play-Based Learning'],[Users,'Assessment & Documentation'],[Sprout,'Curriculum & Learning Design'],[Compass,'Leadership for Learning']]}/>
      {view==='#resources' && <Action to="#leadership">Strategic School Leadership · Programme Structure</Action>}
    </section>
    <section className="training" id="training">
      <Photo sheet="workshops" box={[18,1048,277,143]}/>
      <div><h2>Bring Professional Learning to Your School</h2><p>Customised workshops and professional development programmes for your teaching team.</p></div>
      <Action>Enquire Now</Action>
    </section>
  </>
}

const title = 'Strategic School Leadership'
const subtitle = 'Designing, Implementing and Sustaining School Improvement'
const summary = 'A two-day leadership programme that provides opportunities for deeper institutional reflection, critical analysis of existing systems and hands-on development of planning frameworks.'

function Programmes(){
  return <>
    <Hero sheet="programmes" label="Workshops & Programmes" title="Professional Learning for Educators & School Leaders">
      <p>Practice-based workshops and programmes that build capacity, strengthen school systems and drive meaningful, long-term improvement.</p>
    </Hero>
    <section className="program-list"><div className="eyebrow">Upcoming Programmes</div>
      <h2>Leadership Development for Schools</h2><p>Focused, high-impact programmes for school leaders and management teams.</p>
      <article>
        <Photo sheet="programmes" box={[14,527,273,227]}/>
        <div><small>Leadership Training Programme</small><h3><Link to="#leadership">{title}</Link></h3><strong>{subtitle}</strong><p>{summary}</p>
          <Features items={[[CalendarDays,'2 Days','Programme'],[Clock,'12 Hours','(excluding breaks)'],[Users,'School Leaders','Principals, Academic & Senior Leaders']]}/>
        </div>
        <Action to="#leadership">Register Interest</Action>
      </article>
      <article>
        <Photo sheet="programmes" box={[14,774,274,261]}/>
        <div><small>School Management Development Programme</small><h3>Understanding School Operations, Academic Delivery and Leadership Accountability</h3>
          <strong>From School Ownership to Effective School Governance – Monitoring Quality, Performance and Institutional Growth</strong>
          <p>A one-day programme for management and governing bodies to strengthen school operations, ensure academic quality and build systems for performance and institutional growth.</p>
          <Features items={[[CalendarDays,'1 Day','Programme'],[Clock,'6 Hours','(excluding breaks)'],[Users,'School Owners & Management','Founders, Chairpersons, Trustees, Directors, Correspondents & CEOs']]}/>
        </div>
        <span className="pill">Coming Soon</span>
      </article>
    </section>
    <Banner title="Bring a Programme to Your School" action="Enquire Now" light>Customised workshops and professional learning for your leadership and teaching teams.</Banner>
  </>
}

const days = [
  ['Academic Direction & Quality','Strengthening the Educational Core',[
    'Revisiting vision, mission and learning priorities','Analysing teaching, learning and assessment practices','Using evidence to understand learning quality','Designing improvement goals and academic action plans','Collaborative work: Drafting school improvement priorities']],
  ['Leadership Effectiveness, Systems & Implementation','From Plan to Sustained Practice',[
    'Leading self, teams and a learning culture','Reviewing and strengthening key institutional systems (people, processes, communication and review)','Change management and stakeholder engagement','Designing an implementation and monitoring framework','Collaborative work: A contextual, actionable implementation plan']]
] as const
const details:Item[] = [
  [Clock,'Duration','12 hours of professional learning (excluding breaks)'],
  [Users,'Format','Two-day, in-person workshop'],
  [Users,'Audience','School leaders – founders, principals, heads of school and academic leaders'],
  [MapPin,'Venue','Bengaluru'],[CalendarDays,'Dates','To be announced']
]

function Leadership(){
  return <>
    <Hero sheet="leadership" label="Leadership Training Programme" title={title}>
      <h3>{subtitle}</h3><p>A two-day leadership programme for school leaders to reflect, analyse, plan and build actionable strategies for lasting school improvement.</p>
    </Hero>
    <section className="detail">
      <div>
        <h2>Programme Overview</h2>
        <p>The two-day programme provides opportunities for deeper institutional reflection, critical analysis of existing systems and hands-on development of planning frameworks. While the first day will focus on academic direction and quality, the second day will focus on leadership effectiveness, institutional systems and sustainable implementation.</p>
        <h2>Key Outcomes</h2>
        <Features className="colored" items={[[Target,'Strengthen academic direction and quality'],[Layers,'Analyse and enhance existing school systems'],[Settings,'Develop practical planning frameworks'],[Users,'Build leadership capacity and team alignment'],[Sprout,'Create a sustainable school improvement plan']]}/>
        <h2>Programme Structure</h2>
        {days.map(([topic,name,points],i)=><article key={topic}>
          <div><h2>Day {i+1}</h2><strong>{topic}</strong></div>
          <div><strong>{name}</strong><ul>{points.map(point=><li key={point}>{point}</li>)}</ul></div>
        </article>)}
      </div>
      <aside>
        <div><h3><CalendarDays/>Two-Day Leadership Training Programme</h3>
          {details.map(([Icon,name,text])=><div key={name}><Icon/><p><strong>{name}</strong>{text}</p></div>)}
          <Action>Register Interest</Action>
        </div>
        <div><h3><Mail/>Bring This Programme to Your School</h3><p>We also offer customised leadership programmes for school teams.</p><Action className="outline">Enquire Now</Action></div>
      </aside>
    </section>
    <section className="training audience">
      <Photo sheet="leadership" box={[15,1035,288,142]}/>
      <div><h2>Who Should Attend?</h2>
        <Features items={[[User,'School Founders'],[BriefcaseBusiness,'Principals / Heads of School'],[Users,'Academic Leaders'],[Lightbulb,'Aspiring School Leaders']]}/>
      </div>
    </section>
  </>
}
