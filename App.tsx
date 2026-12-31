import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Home from './Home'
import About from './About'
import Services, { ProfessionalDevelopment } from './Services'
import Workshops from './Workshops'
import { metadata, pages } from './seo'

const links = [['/','Home'],['/about/','About Us'],['/services/','Our Services'],['/workshops/','Workshops'],['/workshops/#resources','Resources']]

function Brand() {
  return <Link className="brand" to="/">
    <img src={import.meta.env.BASE_URL+'NaaviEduWorks.png'} alt="Naavi EduWorks"/>
    <span>Education Consulting &amp;<br/> Professional Development</span>
  </Link>
}

function Header() {
  const {hash} = useLocation()
  const [open,setOpen] = useState(false)
  const [expanded,setExpanded] = useState(false)
  const resources = hash==='#resources'
  return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);setExpanded(false)}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)){setOpen(false);setExpanded(false)}}}>
    <Brand/>
    <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'open':''} onClick={e=>{if((e.target as Element).closest('a')){setOpen(false);setExpanded(false)}}}>
      {links.map(([url,title])=>url.includes('#')?
        <Link className={resources?'active':''} key={url} to={url}>{title}</Link>:
        <div key={url}>
          <NavLink to={url} className={({isActive})=>isActive&&!resources?'active':''}>{title}</NavLink>
          {url==='/services/' && <>
            <button aria-label="Service areas" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}><ChevronDown/></button>
            {expanded && <div className="dropdown"><Link to="/services/professional-development/">Professional Development</Link></div>}
          </>}
        </div>)}
      <Link className="pill navy" state={{view:hash}} to="#contact">Contact Us</Link>
    </nav>
  </header>
}

function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()
  const {pathname,state} = useLocation()
  useEffect(()=>{dialog.current?.showModal()},[])
  const close = ()=> history.state?.idx ? navigate(-1) : navigate(pathname,{replace:true})
  const subject = state?.subject || 'Naavi EduWorks enquiry'
  const email = 'naavieduconsulting@gmail.com'
  return <dialog ref={dialog} aria-labelledby="contact-title" onCancel={close}>
    <button aria-label="Close" onClick={close}><X/></button>
    <h2 id="contact-title">Contact Us</h2>
    {state?.subject && <p>{subject}</p>}
    <a href={'mailto:'+email+'?subject='+encodeURIComponent(subject)}>{email}</a>
    <a href="tel:+919606981268">+91 96069 81268</a>
  </dialog>
}

export function Site() {
  const {pathname,hash} = useLocation()
  const path = pathname.replace(/\/*$/, '/')
  useEffect(()=>{
    if (pages[path]) {
      const {title, description, url} = metadata(path)
      document.title = title
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
      for (const [key, value] of Object.entries({description, 'og:title': title, 'og:description': description, 'og:url': url})) {
        document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.setAttribute('content', value)
      }
    }
    if(hash==="#contact") return
    const target = document.getElementById(hash.slice(1))
    if(target) target.scrollIntoView()
    else window.scrollTo(0,0)
  },[path,hash])
  return <>
    <Header key={pathname+hash}/>
    <main className={path==='/'?'landing':''}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/services/professional-development" element={<ProfessionalDevelopment/>}/>
        <Route path="/workshops" element={<Workshops/>}/>
        <Route path="/contact" element={<Navigate to="/#contact" replace/>}/>
        <Route path="/programmes" element={<Navigate to="/workshops/" replace/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
    {path!=='/' && <footer><div>
      <Brand/>
      <div className="footer-links">{links.map(([url,title])=><Link key={url} to={url}>{title}</Link>)}</div>
      <Link className="pill outline" state={{view:hash}} to="#contact">Contact Us</Link>
    </div></footer>}
    {hash==='#contact' && <ContactDialog/>}
  </>
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/,'')}><Site/></BrowserRouter>
}
export { pages, metadata, origin, brand } from './seo'
