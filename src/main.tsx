import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, ChevronLeft, ChevronRight, Github, Globe2, Layers3, Mail, Menu, MessageCircle, Pause, Play, Search, Sparkles, X } from 'lucide-react';
import './style.css';

const github = 'https://github.com/ifeoluwamorakinyojames-gif';
const email = 'ifeoluwamorakinyojames@gmail.com';
const whatsappNumber = '2348122425315';
const whatsapp = 'https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent('Hello Lumora, I would like to discuss a project.');
const projects = [
  { name:'RUFES Strategic Ventures', sector:'Retail & showroom', description:'A searchable product catalogue for two showrooms, with clear collections and product-specific WhatsApp enquiries.', repo:'Tres-Furniture-Repository', live:'https://rufesventures.com/', color:'rufes', monogram:'RV', screenshot:'rufes', embed:true },
  { name:'Pink Sky Beauty & Wellness', sector:'Beauty & wellness', description:'A service-led website that helps visitors discover treatments, shop products and find the right salon branch.', repo:'PinkSky', live:'https://pinkskybeauty.com/', color:'pinksky', monogram:'PS', screenshot:'pinksky', embed:true },
  { name:'Reborn Collections', sector:'Fashion & commerce', description:'A fashion catalogue with individual shareable product links and easy WhatsApp enquiries.', repo:'reborn-collections', live:'https://reborncollections.com/', color:'reborn', monogram:'RC', screenshot:'reborn', embed:true },
  { name:'Crest Crown Attorneys', sector:'Legal & professional', description:'A professional law firm website that makes practice areas, team information and consultation details easy to navigate.', repo:'Crest-law-firm-', live:'https://crestcrownattorneys.com/', color:'crest', monogram:'CC', screenshot:'crest', embed:false },
  { name:'The Singles Forum', sector:'Community & outreach', description:'A welcoming digital space for community programmes, events and information.', repo:'Thesinglesforum', live:'https://thesinglesforum.com/', color:'singles', monogram:'TS', screenshot:'singles', embed:false },
];
const designs = [
 {name:'Reborn Collections',type:'Campaign artwork',image:'/work/reborn-december.webp',alt:'Reborn December sale campaign artwork with fashion still life',description:'A festive fashion campaign that puts the product and message first.'},
 {name:'House of MoTi',type:'Packaging concept',image:'/work/house-of-moti.webp',alt:'House of MoTi blue and yellow branded shopping bag mockup',description:'A distinctive kidswear packaging design with a playful identity.'},
 {name:'RCCG Hallelujah Zone',type:'Event design',image:'/work/total-recovery.webp',alt:'RCCG Total Recovery programme poster in burgundy and gold',description:'An event flyer designed for clear communication and sharing.'},
];
const services = [
 {icon:Globe2,title:'Websites & online stores',description:'Give customers a professional place to discover your business, browse products, book services or make an enquiry.',tags:['Business sites','Product catalogues','Booking journeys']},
 {icon:Search,title:'Search & digital visibility',description:'Build the technical foundations that help people find you on Google and understand what your business offers.',tags:['SEO','Local visibility','AI search readiness']},
 {icon:Layers3,title:'Brand & graphic design',description:'Communicate confidently with thoughtful visuals for campaigns, flyers, packaging and digital content.',tags:['Campaigns','Social graphics','Print design']},
 {icon:Sparkles,title:'AI & workflow automation',description:'Simplify repetitive digital work and explore practical AI tools that help your team save time.',tags:['Content workflows','Automation','Digital systems']},
];
const nav = [{label:'Services',href:'#services'},{label:'Our work',href:'#work'},{label:'Design',href:'#design'},{label:'About',href:'#about'},{label:'Contact',href:'#contact'}];
type Project = typeof projects[number];

function ProjectVisual({p,className=''}:{p:Project;className?:string}){
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[p.screenshot]);
 return <div className={'project-visual '+p.color+' '+className}>
  <div className="browser-bar"><div className="browser-dots" aria-hidden="true"><i/><i/><i/></div><span>{p.live.replace(/^https?:\/\//,'').replace(/\/$/,'')}</span><ArrowUpRight size={14} aria-hidden="true"/></div>
  <div className="visual-body">{!failed?<img src={'/screenshots/'+p.screenshot+'.webp'} alt={'Homepage of '+p.name} onError={()=>setFailed(true)} loading="lazy"/>:<div className="visual-placeholder"><span>{p.monogram}</span><strong>{p.name}</strong><small>{p.sector}</small></div>}</div>
 </div>;
}
function ProjectShowcase(){
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const [hovered,setHovered]=useState(false);
 useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');if(m.matches)setPaused(true);},[]);
 useEffect(()=>{if(paused||hovered)return;const t=window.setInterval(()=>setActive(i=>(i+1)%projects.length),5200);return()=>clearInterval(t)},[paused,hovered]);
 const p=projects[active]; const move=(direction:number)=>setActive(i=>(i+direction+projects.length)%projects.length);
 return <div className="showcase" aria-label="Selected website slideshow" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setHovered(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setHovered(false)}}>
   <div className="showcase-cap"><span><span className="pulse"/> RECENT WEBSITE PROJECTS</span><span>0{active+1} / 0{projects.length}</span></div>
   <a className="showcase-preview" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={'Visit '+p.name+' website'}><ProjectVisual key={p.live} p={p}/></a>
   <div className="showcase-info"><div><span className="small-label">{p.sector}</span><h3>{p.name}</h3></div><a href={p.live} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={'Visit '+p.name+' website'}><ArrowUpRight size={22}/></a></div>
   <div className="showcase-controls"><div className="slide-dots" aria-label="Choose a website">{projects.map((x,i)=><button type="button" key={x.name} className={i===active?'selected':''} aria-label={'Show '+x.name} aria-pressed={i===active} onClick={()=>setActive(i)}/>)}</div><div className="arrow-controls"><button type="button" aria-label="Previous website" onClick={()=>move(-1)}><ChevronLeft size={19}/></button><button type="button" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button><button type="button" aria-label="Next website" onClick={()=>move(1)}><ChevronRight size={19}/></button></div></div>
 </div>;
}
function ProjectCard({p}:{p:Project}){
 const [interactive,setInteractive]=useState(false);
 return <article className="case-card">
   {interactive&&p.embed?<div className="interactive"><iframe title={'Interactive preview of '+p.name} src={p.live} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/></div>:<a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={'Open '+p.name+' website'}><ProjectVisual p={p}/></a>}
   <div className="case-content"><span className="small-label">{p.sector}</span><h3>{p.name}</h3><p>{p.description}</p><div className="case-actions"><a className="inline-cta" href={p.live} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16}/></a>{p.embed&&<button type="button" className="text-button" onClick={()=>setInteractive(v=>!v)} aria-pressed={interactive}>{interactive?'Close preview':'Try interactive preview'}</button>}<a href={github+'/'+p.repo} target="_blank" rel="noopener noreferrer" className="repo-link" aria-label={'Source code for '+p.name}><Github size={16}/></a></div></div>
 </article>;
}
function EnquiryBox(){
 const [name,setName]=useState('');const [service,setService]=useState('Website / online store');const [detail,setDetail]=useState('');
 const send=()=>{const message='Hello Lumora, I would like to discuss a project.\nService: '+service+(name.trim()?'\nName: '+name.trim():'')+(detail.trim()?'\nProject details: '+detail.trim():'');return 'https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(message)};
 return <div className="enquiry-form"><label htmlFor="enquiry-name">Your name <span>(optional)</span></label><input id="enquiry-name" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Ada"/><label htmlFor="enquiry-service">What can I help you with?</label><select id="enquiry-service" value={service} onChange={e=>setService(e.target.value)}><option>Website / online store</option><option>SEO and digital visibility</option><option>Brand and graphic design</option><option>AI and automation</option><option>Something else</option></select><label htmlFor="enquiry-details">Tell me about your project <span>(optional)</span></label><textarea id="enquiry-details" value={detail} onChange={e=>setDetail(e.target.value)} placeholder="What are you hoping to achieve?" rows={3}/><a className="button primary full" href={send()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/> Continue on WhatsApp <ArrowUpRight size={18}/></a><small>This opens a draft message for you to review. Nothing is sent automatically.</small></div>;
}
function App(){
 const [menu,setMenu]=useState(false);
 const showSeason=new Date()<new Date('2027-01-16T00:00:00+01:00');
 return <div className="site">
   <a className="skip-link" href="#main">Skip to content</a>
   <header className="header"><div className="container nav-wrap"><a href="#top" className="brand" aria-label="Lumora home"><span className="brand-glyph"><Braces size={22}/></span><span>Lumora<span className="brand-dot">.</span><small>Digital studio</small></span></a><nav className={menu?'nav open':'nav'} aria-label="Main navigation">{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setMenu(false)}>{n.label}</a>)}</nav><a className="button nav-cta" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Let’s talk <ArrowUpRight size={17}/></a><button type="button" className="menu-button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X size={24}/>:<Menu size={24}/>}</button></div></header>
   <main id="main"><div id="top"/>
   {showSeason&&<section className="season container" aria-label="Season’s greetings"><div><span className="tiny-star" aria-hidden="true">✦</span><span><strong>Merry Christmas &amp; Happy New Year.</strong><span className="season-sub"> Wishing you a prosperous 2027, from Lumora.</span></span></div><span className="season-number" aria-hidden="true">2027 ✧</span></section>}
   <section className="hero container"><div className="hero-text"><div className="eyebrow"><span className="pulse"/> DIGITAL SOLUTIONS FOR REAL BUSINESSES</div><h1>Make your business <span>impossible to overlook.</span></h1><p className="hero-intro">From a professional website to standout brand designs and smarter digital systems, Lumora helps you connect with the people who matter: your customers.</p><div className="hero-actions"><a href="#contact" className="button primary">Discuss your project <ArrowRight size={21}/></a><a href="#work" className="button outline">See our work <ArrowDown size={18}/></a></div><div className="hero-founder"><img src="/ceo.jpg" alt="Ifeoluwa Morakinyo James"/><div><strong>Ifeoluwa Morakinyo James</strong><span>Founder · Your digital partner</span></div></div></div><ProjectShowcase/></section>
   <section className="client-strip"><div className="container client-wrap"><span>Projects across different industries</span><div>{projects.map(p=><a href={p.live} key={p.name} target="_blank" rel="noopener noreferrer">{p.name}</a>)}</div></div></section>
   <section className="section container" id="services"><div className="section-intro"><div><span className="section-kicker">01 / WHAT WE DO</span><h2>Everything your business needs<br className="desktop-break"/> to thrive online.</h2></div><p>Whether you’re launching your first website or improving an existing brand, we start with your goals, not technical jargon.</p></div><div className="service-grid">{services.map((s,i)=><article key={s.title} className="service-card"><div className="service-top"><span className={'service-icon icon-'+i}><s.icon size={25}/></span><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.description}</p><div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" className="inline-cta">Let’s discuss <ArrowRight size={17}/></a></article>)}</div></section>
   <section className="work-section" id="work"><div className="container section"><div className="section-intro"><div><span className="section-kicker">02 / LIVE WEBSITE PROJECTS</span><h2>Real work. Real websites.</h2></div><p>Explore the different ways we’ve helped businesses present themselves online. Every website has a direct link you can visit.</p></div><div className="case-grid">{projects.map(p=><ProjectCard key={p.name} p={p}/>)}</div></div></section>
   <section className="container section" id="design"><div className="section-intro"><div><span className="section-kicker">03 / CREATIVE WORK</span><h2>Make the right impression.</h2></div><p>Selected campaign, packaging and event design concepts. Visual communication that feels purposeful and memorable.</p></div><div className="design-grid">{designs.map(d=><article className="design-card" key={d.name}><a href={d.image} target="_blank" rel="noopener noreferrer" className="design-art" aria-label={'View '+d.name+' artwork'}><img src={d.image} alt={d.alt} loading="lazy"/><span><ArrowUpRight size={18}/></span></a><div className="design-info"><span className="small-label">{d.type}</span><h3>{d.name}</h3><p>{d.description}</p></div></article>)}</div></section>
   <section className="process"><div className="container section"><div className="section-intro"><div><span className="section-kicker">04 / HOW WE WORK</span><h2>Simple from day one.</h2></div><p>No guesswork. Just a clear process from the first conversation to your digital launch.</p></div><div className="process-grid">{[{n:'01',t:'Tell us your goals',d:'We listen to your business needs, customers, timeline and budget.'},{n:'02',t:'Review the design',d:'We develop a direction and refine the work with your feedback.'},{n:'03',t:'Launch with confidence',d:'We check the experience, publish the approved work and show you how to use it.'}].map(x=><article key={x.n}><span>{x.n}</span><h3>{x.t}</h3><p>{x.d}</p></article>)}</div></div></section>
   <section className="section about container" id="about"><div className="about-photo"><img src="/ceo.jpg" alt="Ifeoluwa Morakinyo James, Founder of Lumora"/><div className="photo-label"><span>MEET THE FOUNDER</span><strong>Ifeoluwa Morakinyo James</strong></div></div><div className="about-copy"><span className="section-kicker">05 / PEOPLE BEHIND THE WORK</span><h2>Someone who cares about your business.</h2><p>I’m Ifeoluwa, founder of Lumora. I combine web development, digital strategy, graphic design and AI to make technology work better for businesses and organisations.</p><p>My goal is simple: give you something useful, attractive and easy to work with, not just a pretty website.</p><a href="#contact" className="inline-cta">Connect with me <ArrowRight size={18}/></a></div></section>
   <section className="container contact" id="contact"><div className="contact-panel"><div className="contact-copy"><span className="section-kicker">06 / LET’S WORK TOGETHER</span><h2>Have an idea?<br/>Let’s make it happen.</h2><p>Tell me what your business needs. We can discuss the right approach and take it from there.</p><div className="contact-links"><a href={'mailto:'+email}><Mail size={19}/> Email me</a><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/> Chat on WhatsApp</a></div></div><EnquiryBox/></div></section></main>
   <footer className="container footer"><a href="#top" className="brand"><span className="brand-glyph"><Braces size={20}/></span><span>Lumora<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Lumora · Built with care.</span><div><a href={github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a><a href="#contact">Contact <ArrowUpRight size={15}/></a></div></footer>
   <a href={whatsapp} className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat with Lumora on WhatsApp"><MessageCircle size={23}/></a>
 </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
