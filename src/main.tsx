import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Github, Globe2, Layers3, Mail, Menu, MousePointer2, Search, Sparkles, X, MessageCircle } from 'lucide-react';
import './style.css';

const github = 'https://github.com/ifeoluwamorakinyojames-gif';
const email = 'ifeoluwamorakinyojames@gmail.com';
const whatsapp = 'https://wa.me/2348122425315?text=Hello%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.';
const projects = [
  { n: '05', name: 'RUFES Strategic Ventures', type: 'FEATURED / SHOWROOM & PRODUCT CATALOGUE', description: 'A responsive showroom catalogue for furniture, lighting, fitness and playground equipment in Lagos and Warri, with product-specific WhatsApp enquiries, structured product pages and an administrative content workflow.', technologies: ['Next.js', 'TypeScript', 'Cloudflare Pages', 'Catalogue SEO'], repo: 'Tres-Furniture-Repository', live: 'https://rufesventures.com/', theme: 'burgundy', monogram: 'RV', label: 'Explore the showroom.', featured: true },
  { n: '01', name: 'Pink Sky Beauty & Wellness', type: 'SERVICE PLATFORM / CONTENT', description: 'A beauty and wellness website with a managed content system, two salon locations, service information, articles, product pages and WhatsApp appointment enquiries.', technologies: ['React', 'TypeScript', 'Sanity', 'Vite'], repo: 'PinkSky', live: 'https://pinkskybeauty.com/', theme: 'pink', monogram: 'PS', label: 'Beauty, thoughtfully digital.' },
  { n: '02', name: 'Reborn Collections', type: 'COMMERCE / PRODUCT DISCOVERY', description: 'A fashion storefront with individual shareable product pages, organised collections and a product-specific WhatsApp enquiry journey.', technologies: ['React', 'TypeScript', 'Tailwind', 'Sanity'], repo: 'reborn-collections', live: 'https://reborncollections.com/', theme: 'cream', monogram: 'RC', label: 'Discover your next look.' },
  { n: '03', name: 'Crest Crown Attorneys', type: 'PROFESSIONAL SERVICES / WEB', description: 'A legal services experience designed to make practice areas, firm information and enquiries easy to navigate.', technologies: ['Vite', 'JavaScript'], repo: 'Crest-law-firm-', live: 'https://crestcrownattorneys.com/', theme: 'gold', monogram: 'CC', label: 'Trust. Justice. Results.' },
  { n: '04', name: 'The Singles Forum', type: 'COMMUNITY / WEB EXPERIENCE', description: 'A community-focused website for outreach, programmes and information, designed around purpose, people and fellowship.', technologies: ['Community', 'Web'], repo: 'Thesinglesforum', live: 'https://thesinglesforum.com/', theme: 'purple', monogram: 'TS', label: 'Purpose. People. Community.' }
];
const designWork = [
  { name: 'Reborn Collections', type: 'SEASONAL CAMPAIGN', image: '/work/reborn-december.webp', alt: 'Reborn December Sale creative concept with fashion still life and orange ribbon', detail: 'A festive retail campaign concept pairing editorial fashion imagery with clear promotional typography.' },
  { name: 'House of MoTi', type: 'BRAND PACKAGING / MOCKUP', image: '/work/house-of-moti.webp', alt: 'House of MoTi yellow and blue kidswear branded shopping bag mockup', detail: 'A playful premium packaging concept for a children’s denim and fashion brand.' },
  { name: 'RCCG Hallelujah Zone', type: 'EVENT PROMOTION', image: '/work/total-recovery.webp', alt: 'Total Recovery end of year church programme design in burgundy and gold', detail: 'Event artwork with a strong visual hierarchy, coordinated typography and a three-day programme layout.' },
];
const capabilities = [
 { icon: Code2, label: 'Web engineering', detail: 'Thoughtful web applications, responsive interfaces and maintainable architecture.' },
 { icon: Search, label: 'SEO · GEO · AEO', detail: 'Search-friendly architecture, structured content and improved discoverability.' },
 { icon: Sparkles, label: 'AI solutions', detail: 'Practical AI-assisted experiences and digital workflows.' },
 { icon: Layers3, label: 'Product & visual design', detail: 'Clear user journeys, brand campaigns, creative assets and business-first decisions.' }
];
const links = [{ label: 'Work', href: '#work' }, { label: 'Design', href: '#design' }, { label: 'Expertise', href: '#expertise' }, { label: 'About', href: '#about' }, { label: 'Contact', href: '#contact' }];
function App(){
  const [menuOpen, setMenuOpen] = useState(false);
  const showSeason = new Date() < new Date('2027-01-16T00:00:00+01:00');
  return <div className="site">
    <div className="background-glow" aria-hidden="true"/>
    <header className="header container">
      <a href="#top" className="brand" aria-label="Lumora home"><span className="brand-glyph"><Braces size={19}/></span> LUMORA<span className="accent">.</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(x => <a href={x.href} key={x.href} onClick={() => setMenuOpen(false)}>{x.label}</a>)}</nav>
      <a href={github} className="github-button" target="_blank" rel="noreferrer"><Github size={16}/> <span>My GitHub</span><ArrowUpRight size={14}/></a>
      <button className="menu-button" type="button" onClick={() => setMenuOpen(x => !x)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
    </header>
    <main id="top">
      {showSeason && <section className="season-section container" aria-labelledby="season-heading">
        <div className="season-card">
          <div className="season-copy">
            <div className="season-kicker"><span aria-hidden="true">✦</span> A FESTIVE NOTE FROM LUMORA</div>
            <h2 id="season-heading">Season’s greetings<span>.</span></h2>
            <p>Merry Christmas and a prosperous New Year. Thank you for the opportunities to create, innovate and grow together.</p>
            <p className="season-signature">With gratitude, <strong>Ifeoluwa Morakinyo James · Lumora</strong></p>
          </div>
          <div className="season-art" aria-hidden="true">
            <div className="season-ring ring-one"/><div className="season-ring ring-two"/><div className="season-ring ring-three"/>
            <span className="season-spark spark-a">✧</span><span className="season-spark spark-b">✦</span><span className="season-spark spark-c">✧</span>
            <div className="season-year"><span>HELLO,</span><strong>2027</strong><span>NEW POSSIBILITIES</span></div>
          </div>
        </div>
      </section>}
      <section className="hero container">
        <motion.div className="hero-copy" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          <div className="availability"><span className="availability-dot"/> WEB DEVELOPMENT · SEO · AI</div>
          <p className="eyebrow">IFEOLUWA MORAKINYO JAMES · CEO, LUMORA</p>
          <h1>Ideas deserve<br/><em>exceptional</em><br/>execution<span className="accent">.</span></h1>
          <p className="hero-sub">I design and build digital experiences where thoughtful engineering meets real business impact.</p>
          <div className="hero-actions"><a href="#work" className="button-main">Explore selected work <ArrowUpRight size={18}/></a><a className="button-text" href="#contact">Let's connect <ArrowRight size={17}/></a></div>
          <div className="hero-mini"><span><Globe2 size={15}/> Building for the web</span><span><MousePointer2 size={15}/> Experience-led development</span></div>
        </motion.div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}} aria-hidden="true"><div className="art-outer"/><div className="art-middle"/><div className="art-inner"/><div className="art-center"><Braces size={76} strokeWidth={1}/></div><div className="floating-tag tag-one">CREATIVE ENGINEERING <span>↗</span></div><div className="floating-tag tag-two"><span className="tag-dot"/> SYSTEMS ONLINE</div><div className="art-cross cross-one">✳</div><div className="art-cross cross-two">+</div></motion.div>
        <a href="#work" className="scroll-cue" aria-label="Scroll to selected work"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>
      <section className="section work-section container" id="work">
        <div className="section-head"><div><div className="section-label">01 — SELECTED WORK</div><h2>Projects built with<br/><span className="muted-heading">intention.</span></h2></div><a href={github} target="_blank" rel="noreferrer" className="section-link">Browse GitHub <ArrowUpRight size={18}/></a></div>
        <p className="section-desc">Explore recent digital projects, from showroom catalogues to commerce, wellness and professional services. Scroll inside a live preview or open the complete website and source repository.</p>
        <div className="project-grid">{projects.map(p => <article key={p.n} className={p.featured ? "project-card featured-project" : "project-card"}><div className={'project-cover '+p.theme+(p.live ? ' interactive-cover' : '')}>{p.live ? <div className="live-site-frame"><div className="browser-toolbar"><span className="browser-dots" aria-hidden="true"><i/><i/><i/></span><span className="browser-address">{p.live.replace(/^https?:\/\//, '')}</span><a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={'Open '+p.name+' in a new tab'}><ArrowUpRight size={16}/></a></div>{p.n === '03' || p.n === '04' ? <a className="website-screenshot" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={'Open the real ' + p.name + ' website'}><img src={'https://s.wordpress.com/mshots/v1/' + encodeURIComponent(p.live) + '?w=1200'} alt={'Unmodified screenshot of ' + p.name + ' homepage'} loading="lazy" onError={e => {e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add('screenshot-unavailable');}}/><span className="screenshot-fallback-label">Open the real {p.name} website <ArrowUpRight size={18}/></span></a> : <iframe title={p.name + ' interactive live website'} src={p.live} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/>}<div className="live-site-caption">{p.n === '03' || p.n === '04' ? 'ACTUAL WEBSITE SNAPSHOT · OPEN TO EXPLORE' : 'SCROLL & EXPLORE THE REAL WEBSITE'} · <a href={p.live} target="_blank" rel="noopener noreferrer">Open full site <ArrowUpRight size={13}/></a></div></div> : <><div className="cover-top"><span>{p.n} / FEATURED PROJECT</span><ArrowUpRight size={20}/></div><div className="cover-design"><span className="cover-monogram">{p.monogram}</span><div className="cover-lines"><i/><i/><i/></div><span className="cover-label">Live website URL pending · {p.label}</span></div></> }</div><div className="project-meta">{p.type}</div><div className="project-heading"><h3>{p.name}</h3><a href={github+'/'+p.repo} target="_blank" rel="noreferrer" aria-label={'Open '+p.name+' GitHub repository'}><ArrowUpRight size={22}/></a></div><p>{p.description}</p><div className="technologies">{p.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Visit live website <ArrowUpRight size={16}/></a>}<a href={github+'/'+p.repo} target="_blank" rel="noopener noreferrer">View GitHub repository <Github size={16}/></a></div></article>)}</div>
      </section>
      <section className="section design-section container" id="design">
        <div className="section-head"><div><div className="section-label">02 — CREATIVE WORK</div><h2>Brands with<br/><span className="muted-heading">a clear visual voice.</span></h2></div></div>
        <p className="section-desc">Selected campaign and packaging design concepts, created for digital and print communication.</p>
        <div className="design-grid">{designWork.map(d => <article className="design-card" key={d.name}>
          <a href={d.image} className="design-image" target="_blank" rel="noopener noreferrer" aria-label={'View '+d.name+' artwork'}><img src={d.image} alt={d.alt} loading="lazy"/><span>View artwork <ArrowUpRight size={15}/></span></a>
          <div className="project-meta">{d.type}</div><h3>{d.name}</h3><p>{d.detail}</p>
        </article>)}</div>
      </section>
      <section className="section expertise-section" id="expertise"><div className="container"><div className="section-label">03 — EXPERTISE</div><div className="expertise-intro"><h2>Different disciplines.<br/><span className="muted-heading">One clear purpose.</span></h2><p>Combining engineering, strategy and emerging technology to create digital products with intention.</p></div><div className="capability-grid">{capabilities.map((c,i)=><div className="capability" key={c.label}><div className="cap-icon"><c.icon size={25} strokeWidth={1.5}/></div><div className="cap-num">0{i+1}</div><h3>{c.label}</h3><p>{c.detail}</p></div>)}</div></div></section>
      <section className="section about-section container" id="about"><div><div className="section-label">04 — MEET THE FOUNDER</div><h2>Meet the person<br/><span className="muted-heading">behind Lumora.</span></h2><div className="founder-photo"><img src="/ceo.jpg" alt="Ifeoluwa Morakinyo James, Founder and CEO of Lumora" loading="lazy" /></div></div><div className="about-content"><div className="founder-role">FOUNDER &amp; CEO · LUMORA</div><h3 className="founder-name">Ifeoluwa Morakinyo James</h3><p>I am a web developer and digital creative working across modern frontend engineering, content platforms, SEO, visual communication and practical AI solutions. I enjoy transforming complex requirements into experiences that feel simple and valuable.</p><p>My approach balances visual clarity, technical foundations and the needs of the people using the product. The projects above bring together my website development and selected creative work.</p><a href={github} className="inline-link" target="_blank" rel="noreferrer"><Github size={17}/> Explore my repositories <ArrowUpRight size={17}/></a></div></section>
      <section className="contact-section container" id="contact"><div className="contact-panel"><div className="section-label">05 — LET'S BUILD SOMETHING</div><h2>Have something<br/><em>great in mind?</em></h2><p>I'd love to hear about the challenge you're solving.</p><div className="contact-actions"><a href={'mailto:'+email+'?subject='+encodeURIComponent('Project enquiry — Lumora')} className="button-main">Start a conversation <Mail size={19}/></a><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="button-text">Chat on WhatsApp <MessageCircle size={18}/></a></div><div className="contact-deco" aria-hidden="true"><Braces size={184} strokeWidth={.5}/></div></div></section>
    </main>
    <footer className="footer container"><a href="#top" className="footer-brand">LUMORA<span className="accent">.</span></a><span>© {new Date().getFullYear()} · Designed with intention.</span><div><a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={'mailto:'+email}>Email <ArrowUpRight size={14}/></a><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14}/></a></div></footer>
    <a href={whatsapp} className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp at 08122425315" title="Chat on WhatsApp"><MessageCircle size={25}/><span>WhatsApp</span></a>
  </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
