import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteData } from '@/data/site.js';

type PageKind = 'solutions' | 'hardware' | 'stories' | 'team' | 'resources' | 'contact';
const image = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=90`;
const pageCopy: Record<PageKind, { eyebrow: string; title: string; intro: string }> = {
  solutions: { eyebrow: 'ONE PARTNER. EVERY POSSIBILITY.', title: 'Technology that works together.', intro: 'Integrated expertise and real-world experience to keep your business moving.' },
  hardware: { eyebrow: 'INFRASTRUCTURE, READY FOR ANYTHING', title: 'Hardware innovation.', intro: 'Enterprise-grade technology, carefully chosen for performance, reliability, and scale.' },
  stories: { eyebrow: 'OUTCOMES THAT MATTER', title: 'Success, in practice.', intro: 'See how thoughtful technology partnerships help teams move forward.' },
  team: { eyebrow: 'EXPERIENCE YOU CAN COUNT ON', title: 'People behind progress.', intro: 'Good technology starts with good people. Meet the team in your corner.' },
  resources: { eyebrow: 'IDEAS FOR WHAT’S NEXT', title: 'Resources and insights.', intro: 'Practical perspectives on infrastructure, security, cloud, and enterprise technology.' },
  contact: { eyebrow: 'A GOOD CONVERSATION STARTS HERE', title: 'Let’s build what’s next.', intro: 'Tell us where you want to go. We’ll help you find the right path forward.' },
};

export default function InnerPage({ kind }: { kind: PageKind }) {
  const copy = pageCopy[kind];
  const isSolutions = kind === 'solutions';
  const isHardware = kind === 'hardware';
  const isStories = kind === 'stories' || kind === 'resources';
  const isTeam = kind === 'team';
  return <div className="inner-site">
    <section className="inner-hero"><div className="shell"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p>{copy.intro}</p></div></section>
    <section className="inner-content shell">
      {isSolutions && <div className="inner-card-grid">{siteData.solutions.map((item) => <article className="inner-card" key={item.title}><div className="inner-card-image" style={{ backgroundImage: `url(${image(item.image)})` }}/><div className="inner-card-copy"><span className="inner-index">{item.tag}</span><h2>{item.title}</h2><p>{item.text}</p><Link href="/contact">Explore {item.linkLabel} <ArrowRight size={15}/></Link></div></article>)}</div>}
      {isHardware && <div className="inner-card-grid">{siteData.products.map((item) => <article className="inner-card" key={item.name}><div className="inner-card-image" style={{ backgroundImage: `url(${image(item.image)})` }}/><div className="inner-card-copy"><span className="inner-index">{item.type}</span><h2>{item.name}</h2><p>{item.spec}</p><Link href="/contact">Ask about this system <ArrowRight size={15}/></Link></div></article>)}</div>}
      {isStories && <div className="inner-card-grid">{siteData.stories.map((item) => <article className="inner-card" key={item.title}><div className="inner-card-image" style={{ backgroundImage: `url(${image(item.image)})` }}/><div className="inner-card-copy"><span className="inner-index">{item.category}</span><h2>{item.title}</h2><p>Explore the approach, partnership, and outcomes behind this customer story.</p><Link href="/contact">Read the story <ArrowUpRight size={15}/></Link></div></article>)}</div>}
      {isTeam && <div className="inner-card-grid team-page-grid">{siteData.team.map((person) => <article className="inner-card" key={person.name}><div className="inner-card-image" style={{ backgroundImage: `url(${image(person.image)})` }}/><div className="inner-card-copy"><span className="inner-index">{person.label}</span><h2>{person.name}</h2><p className="inner-role">{person.role}</p><p>{person.bio || 'Bringing deep expertise and a practical approach to every client partnership.'}</p></div></article>)}</div>}
      {kind === 'contact' && <div className="inner-contact"><div><h2>Tell us what you need.</h2><p>Share a few details and a specialist will follow up within one business day.</p><a href="mailto:hello@techtycoons.com">hello@techtycoons.com <ArrowUpRight size={15}/></a></div><form action="mailto:hello@techtycoons.com" method="get"><label>Full name<input name="name" required placeholder="Your name"/></label><label>Work email<input name="email" type="email" required placeholder="you@company.com"/></label><label>Company<input name="company" placeholder="Company name"/></label><label>Project details<textarea name="details" rows={4} placeholder="What are you looking to accomplish?"/></label><button className="btn btn-primary" type="submit">Start a conversation <ArrowRight size={15}/></button></form></div>}
    </section>
  </div>;
}
