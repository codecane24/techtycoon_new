'use client';

import { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Building2, ChevronLeft, ChevronRight, Globe2, Network, Radio, Server, Star, Zap } from 'lucide-react';
import { useSiteTheme } from '@/components/site-chrome';

type Data = { slides: any[]; solutions: any[]; products: any[]; stories: any[]; team: any[]; clients: string[]; stats: any[] };
const img = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=90`;
const clientLogos: Record<string, { label: string; slug: string; color: string }> = {
  aws: { label: 'AWS', slug: 'amazonaws', color: 'FF9900' },
  Microsoft: { label: 'Microsoft', slug: 'microsoft', color: '5E5E5E' },
  DELL: { label: 'Dell', slug: 'dell', color: '007DB8' },
  HPE: { label: 'HPE', slug: 'hpe', color: '01A982' },
  cisco: { label: 'Cisco', slug: 'cisco', color: '1BA0D7' },
  vodafone: { label: 'Vodafone', slug: 'vodafone', color: 'E60000' },
  Lenovo: { label: 'Lenovo', slug: 'lenovo', color: 'E2231A' },
  Intel: { label: 'Intel', slug: 'intel', color: '0071C5' },
};

export default function Home() {
  const [data, setData] = useState<Data | null>(null);
  const [slide, setSlide] = useState(0); const [productIndex, setProductIndex] = useState(0); const [activeFilter, setActiveFilter] = useState('All');
  const { openInquiry } = useSiteTheme();
  useEffect(() => { fetch('/api/site').then(r => r.json()).then(setData).catch(() => {}); }, []);
  useEffect(() => { const id = setInterval(() => setSlide(s => (data ? (s + 1) % data.slides.length : s)), 7000); return () => clearInterval(id); }, [data]);
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .scroll-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { elements.forEach(el => el.classList.add('revealed')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -36px 0px' });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [data]);
  const products = useMemo(() => (data?.products || []).filter((p:any) => activeFilter === 'All' || p.type === activeFilter), [data, activeFilter]);
  const current = data?.slides?.[slide];
  const changeSlide = (step:number) => setSlide(s => (s + step + (data?.slides.length || 1)) % (data?.slides.length || 1));
  const visibleProducts = typeof window === 'undefined' ? 4 : window.innerWidth <= 560 ? 1 : window.innerWidth <= 800 ? 2 : 4;
  const maxProductIndex = Math.max(0, products.length - visibleProducts);
  const changeProduct = (step:number) => setProductIndex(i => Math.max(0, Math.min(maxProductIndex, i + step)));

  return <>
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-main">
          <div className="hero-copy" key={slide}>
            <p className="eyebrow"><span className="eyebrow-line"/>{current?.eyebrow || 'TECHNOLOGY THAT MOVES YOU FORWARD'}</p>
            <h1>{current?.title || 'Integrated IT Excellence.'}<br/><span style={{'--typing-steps':(current?.accent || 'Realized.').length} as React.CSSProperties}>{current?.accent || 'Realized.'}</span></h1>
            <p className="hero-text">{current?.text || 'We bring your infrastructure, people, and possibilities together to make what’s next work for you.'}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#solutions">{current?.cta || 'Explore our solutions'} <ArrowRight size={16}/></a>
              <a className="btn btn-ghost" href="#contact">Talk to our team <ArrowUpRight size={15}/></a>
            </div>
            <a href="#trust" className="scroll-cue">Scroll to explore <ArrowDown size={13}/></a>
          </div>
          <div className="hero-visual">
            <div className="hero-image" style={{ backgroundImage: current ? `url(${img(current.image, 1900)})` : undefined }}/>
            <div className="hero-visual-shade"/>
            <div className="hero-telemetry hero-telemetry-sla">
              <span className="telemetry-heading"><i/>LIVE OPERATIONAL SLA</span>
              <b>99.992% <small>· GLOBAL DELIVERY</small></b>
              <svg viewBox="0 0 150 30" aria-hidden="true"><polyline points="0,23 22,17 40,21 63,10 80,14 102,7 123,13 150,4"/></svg>
            </div>
            <div className="hero-telemetry hero-telemetry-network">
              <span><Radio size={13}/> NETWORK STATUS</span><b>ACTIVE</b>
              <small>• &nbsp;100 Gbps Backbone</small><small>• &nbsp;0% packet loss</small>
            </div>
            <div className="hero-telemetry hero-telemetry-nodes">
              <span>DATACENTER TELEMETRY</span><b>SECURE NODES: 12,482 ONLINE</b>
              <svg viewBox="0 0 150 38" aria-hidden="true"><polyline points="0,30 18,23 34,28 51,15 67,22 82,12 100,18 119,5 135,12 150,2"/></svg>
            </div>
            <div className="hero-controls">
              <div className="slide-count"><b>0{slide + 1}</b> <span>/ 0{data?.slides.length || 3}</span></div>
              <button aria-label="Previous slide" onClick={() => changeSlide(-1)}><ChevronLeft size={18}/></button>
              <button aria-label="Next slide" onClick={() => changeSlide(1)}><ChevronRight size={18}/></button>
              <div className="slide-progress"><span style={{ width: `${((slide+1)/(data?.slides.length || 3))*100}%` }}/></div>
            </div>
          </div>
        </div>
        <div className="hero-stats">{data?.stats.map((s,i)=>{const StatIcon=[Server,Star,Building2,Zap][i]||Activity; return <div className="hero-stat" key={s.value} style={{'--stat-accent':['#30d3e8','#a866f2','#18bd98','#f3aa25'][i]||'#30d3e8'} as React.CSSProperties}><span className="hero-stat-icon"><StatIcon size={20}/></span><div className="hero-stat-copy"><b>{s.value}</b><span>{s.label}</span></div><small>{s.detail}</small></div>;})}</div>
      </div>
    </section>
    <section className="trust-strip scroll-reveal" id="trust"><div className="shell"><p className="micro-heading">TRUSTED BY TEAMS THAT BUILD WHAT’S NEXT</p><div className="marquee-window"><div className="client-track">{[...(data?.clients || []), ...(data?.clients || [])].map((brand,i)=>{ const logo = clientLogos[brand]; return <span key={`${brand}-${i}`} className="client-logo"><img src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`} alt="" aria-hidden="true"/><b>{logo.label}</b></span>; })}</div></div></div></section>
    <section className="section solutions-section scroll-reveal" id="solutions"><div className="shell"><div className="section-heading reveal"><p className="eyebrow">ONE PARTNER. EVERY POSSIBILITY.</p><h2>Technology that <span>works together.</span></h2><p>Integrated expertise and real-world experience to keep your business moving.</p></div><div className="solution-grid">{data?.solutions.map((item,i)=><a className="solution-card reveal" href="#contact" key={item.title} style={{'--delay':`${i*70}ms`,'--accent':item.accent} as React.CSSProperties}><div className="card-photo" style={{backgroundImage:`url(${img(item.image,1000)})`}}/><span className="card-number">{item.tag}</span><div className="solution-info"><h3>{item.title}</h3><p>{item.text}</p><span className="solution-link">Explore {item.linkLabel} <ArrowRight size={14}/></span></div></a>)}</div></div></section>
    <section className="section hardware-section scroll-reveal" id="hardware"><div className="shell"><div className="section-heading reveal"><p className="eyebrow">INFRASTRUCTURE, READY FOR ANYTHING</p><h2>Hardware <span>innovation.</span></h2><p>Enterprise-grade technology, carefully chosen for performance, reliability, and scale.</p></div><div className="hardware-tools reveal"><div className="filter-list">{['All','Servers','Storage','Networking','Edge','AI'].map(f=><button key={f} className={activeFilter===f?'selected':''} onClick={()=>{setActiveFilter(f);setProductIndex(0)}}>{f}</button>)}</div><div className="carousel-controls"><button aria-label="Previous hardware" onClick={()=>changeProduct(-1)} disabled={productIndex===0}><ChevronLeft size={17}/></button><button aria-label="Next hardware" onClick={()=>changeProduct(1)} disabled={productIndex>=products.length-1}><ChevronRight size={17}/></button></div></div><div className="product-window"><div className="product-track" style={{'--index':productIndex} as React.CSSProperties}>{products.map((p:any,i:number)=><article className="product-card reveal" key={p.name}><div className="product-image" style={{backgroundImage:`url(${img(p.image,900)})`}}><span>{p.type}</span></div><div className="product-body"><h3>{p.name}</h3><p>{p.spec}</p><a href="#contact">Ask about this system <ArrowRight size={13}/></a></div></article>)}</div></div><div className="hardware-bottom"><span>Showing {products.length ? productIndex+1 : 0}–{Math.min(productIndex+4,products.length)} of {products.length} systems</span><a href="#contact">Explore the full ecosystem <ArrowRight size={15}/></a></div></div></section>
    <section className="section stories-section scroll-reveal" id="stories"><div className="shell"><div className="split-heading reveal"><div><p className="eyebrow">OUTCOMES THAT MATTER</p><h2>Success, <span>in practice.</span></h2></div><a href="#contact" className="text-link">Explore all stories <ArrowRight size={16}/></a></div><div className="story-grid">{data?.stories.map((s:any,i:number)=><a href="#contact" className="story-card reveal" style={{'--delay':`${i*80}ms`} as React.CSSProperties} key={s.title}><div className="story-image" style={{backgroundImage:`url(${img(s.image,1200)})`}}><span>0{i+1}</span></div><div className="story-copy"><p className="eyebrow">{s.category}</p><h3>{s.title}</h3><span className="story-link">Read the story <ArrowUpRight size={15}/></span></div></a>)}</div></div></section>
    <section className="section team-section scroll-reveal" id="team"><div className="shell"><div className="section-heading reveal"><p className="eyebrow">EXPERIENCE YOU CAN COUNT ON</p><h2>People behind <span>progress.</span></h2><p>Good technology starts with good people. Meet the team in your corner.</p></div><div className="team-grid">{data?.team.map((person:any,i:number)=><article className={`team-card reveal ${i===0?'team-card-featured':''}`} key={person.name} style={{'--delay':`${i*110}ms`,'--accent':person.accent} as React.CSSProperties}><div className="team-image" style={{backgroundImage:`url(${img(person.image,1000)})`}}/><span className="team-badge">0{i+1} / {person.label}</span><div className="team-copy"><h3>{person.name}</h3><p className="team-role">{person.role}</p>{person.bio && <p className="team-bio">{person.bio}</p>}<span className="team-link">{i===0?'View executive bio':'Explore leadership profile'} <ArrowRight size={14}/></span></div></article>)}</div></div></section>
    <section className="section contact-section scroll-reveal" id="contact"><div className="shell"><div className="contact-head reveal"><p className="eyebrow">A GOOD CONVERSATION STARTS HERE</p><h2>Let’s build what’s <span>next.</span></h2><p>Tell us where you want to go. We’ll help you find the right path forward.</p></div><div className="contact-grid"><form className="contact-form reveal" onSubmit={e=>{e.preventDefault();openInquiry()}}><div className="contact-form-head"><div><p className="eyebrow">START A PROJECT</p><h3>Tell us what you need.</h3></div><span className="form-icon"><Network size={19}/></span></div><div className="form-grid"><label>Full name<input required placeholder="Your name"/></label><label>Work email<input type="email" required placeholder="you@company.com"/></label><label>Company<input placeholder="Company name"/></label><label>Phone number<input type="tel" placeholder="Phone number"/></label></div><label>Project area<select defaultValue=""><option value="" disabled>Select a solution</option><option>IT infrastructure</option><option>Cloud & data center</option><option>Hardware & networking</option><option>Security & consulting</option></select></label><label>What are you looking to accomplish?<textarea rows={3} placeholder="Share a few details about your project…"/></label><button className="btn btn-primary submit" type="submit">Request a consultation <ArrowRight size={16}/></button><p className="privacy-note">By submitting, you agree to be contacted by our team about your request.</p></form><div className="contact-aside reveal"><div className="office-image" style={{backgroundImage:`url(${img('photo-1497366811353-6870744d04b2',1400)})`}}><span>OUR HOME BASE</span></div><div className="office-details"><div className="office-icon"><Globe2 size={17}/></div><div><h3>Built to support you, everywhere.</h3><p>Local understanding. Enterprise reach. A technology partner that meets you where you are.</p><a href="mailto:hello@techtycoons.com">hello@techtycoons.com <ArrowUpRight size={14}/></a></div></div><div className="contact-meta"><span><i/> Available for new projects</span><span>Response time: within 1 business day</span></div></div></div></div></section>
  </>;
}
