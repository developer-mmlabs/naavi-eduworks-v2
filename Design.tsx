import type { ReactNode } from 'react'
import { ArrowRight, type LucideIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import home from './Home.jpeg'
import about from './About-us.jpeg'
import services from './Our-services.jpeg'
import workshops from './Workshops1.jpeg'
import leadership from './Workshops2.jpeg'
import programmes from './Workshops3.jpeg'

const sheets = {home, about, services, workshops, leadership, programmes}
type Sheet = keyof typeof sheets
type Box = [number,number,number,number]

// Each supplied layout is an 853 × 1280 sprite sheet. Only the photo
// rectangle is visible, with the surrounding content rendered as HTML.
export function Photo({sheet, box, alt='', className=''}: {
  sheet: Sheet, box: Box, alt?: string, className?: string
}) {
  const [x,y,w,h] = box
  return <div className={'photo '+className} style={{aspectRatio:w+'/'+h}}>
    <img src={sheets[sheet]} alt={alt} style={{
      width:85300/w+'%',height:128000/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'
    }}/>
  </div>
}

const heroes: Record<Sheet,Box> = {
  home:[393,91,429,253], about:[390,100,433,273], services:[380,101,441,293],
  workshops:[390,87,427,263], programmes:[391,89,431,275], leadership:[440,96,381,252]
}
export function Hero({sheet,label,title,children}:{
  sheet:Sheet,label?:string,title:ReactNode,children:ReactNode
}) {
  return <section className={'hero '+sheet}>
    <div>
      {sheet==='leadership' && <Link className="back" to="/workshops/#programmes">← Back to Workshops &amp; Programmes</Link>}
      {label && <div className="eyebrow">{label}</div>}
      <h1>{title}</h1>{children}
    </div>
    <div className="hero-art"><Photo sheet={sheet} box={heroes[sheet]}/></div>
  </section>
}

export function Action({to='#contact',children='Get in Touch',className=''}:{
  to?:string,children?:ReactNode,className?:string
}) {
  const {hash} = useLocation()
  const subject = hash==='#leadership' ? children+' – Strategic School Leadership' : undefined
  return <Link state={{view:hash,subject}} className={'pill '+className} to={to}>{children}<ArrowRight/></Link>
}

export type Item = [LucideIcon,string,string?]
export function Features({items,className=''}:{items:Item[],className?:string}) {
  return <div className={'features '+className}>
    {items.map(([Icon,title,description])=><div key={title}>
      <span className="symbol"><Icon/></span>
      <div><strong>{title}</strong>{description && <p>{description}</p>}</div>
    </div>)}
  </div>
}

export function Banner({title,children,action,light=false}:{
  title:ReactNode,children?:ReactNode,action?:string,light?:boolean
}) {
  return <section className={'banner '+(light?'light':'')}>
    <div className="circles"/><h2>{title}</h2>{children && <p>{children}</p>}
    <Action>{action}</Action>
  </section>
}
