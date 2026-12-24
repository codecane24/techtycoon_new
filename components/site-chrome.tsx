'use client';

import { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Moon, Phone, Sun, X } from 'lucide-react';

type Theme = 'dark' | 'light';
const ThemeContext = createContext<{ theme: Theme; setTheme: (theme: Theme) => void; openInquiry: () => void } | null>(null);
export function useSiteTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useSiteTheme must be used inside SiteChrome');
  return value;
}

const navigation = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Hardware Ecosystem', href: '/hardware' },
  { label: 'Success Stories', href: '/stories' },
  { label: 'Leadership Team', href: '/team' },
  { label: 'Resources', href: '/resources' },
];

function Brand() {
  return <Link href="/" className="brand" aria-label="Tech Tycoons home"><span className="brand-mark"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 36 7v12c0 9-6 15-16 19C10 34 4 28 4 19V7z" fill="#17243a" stroke="#9ca9bc" strokeWidth="1.3"/><path d="M7 10 19 6v12H7z" fill="#f05b3c"/><path d="M21 6 33 10v8H21z" fill="#e7edf3"/><path d="M7 20h12v13C11 30 7 26 7 20" fill="#67b957"/><path d="M21 20h12c-.5 6-4.5 10-12 13z" fill="#38a7d1"/><path d="M19 5v30M5 19h30" stroke="#17243a" strokeWidth="2"/></svg></span><span className="brand-copy"><b>TECHTYCOONS</b><small>TECHNOLOGY · TRUST · TRANSFORMATION</small></span></Link>;
}

function InquiryModal({ close }: { close: () => void }) {
  const [sent, setSent] = useState(false);
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && close()}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title"><button className="modal-close" aria-label="Close inquiry form" onClick={close}><X size={19}/></button>{sent ? <div className="success"><span><Check size={24}/></span><p className="eyebrow">MESSAGE RECEIVED</p><h2>Thanks for reaching out.</h2><p>Our team will be in touch with you shortly.</p><button className="btn btn-primary" onClick={close}>Back to the site <ArrowRight size={16}/></button></div> : <><p className="eyebrow">LET’S TALK TECHNOLOGY</p><h2 id="inquiry-title">How can we help?</h2><p className="modal-intro">Tell us a little about what you’re looking for. A specialist will follow up soon.</p><form onSubmit={event => { event.preventDefault(); setSent(true); }}><div className="form-grid"><label>Your name<input required placeholder="Full name" autoComplete="name"/></label><label>Work email<input required type="email" placeholder="you@company.com" autoComplete="email"/></label><label>Company<input placeholder="Company name" autoComplete="organization"/></label><label>Phone<input type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel"/></label></div><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a solution</option><option>IT infrastructure</option><option>Cloud and data center</option><option>Hardware procurement</option><option>Cybersecurity</option><option>Something else</option></select></label><label>Tell us about your project<textarea rows={3} placeholder="A few details to help us get started…"/></label><button className="btn btn-primary submit" type="submit">Send inquiry <ArrowRight size={16}/></button><p className="privacy-note">Your information stays private and is only used to respond to your inquiry.</p></form></>}</div></div>;
}

function Header({ onInquiry }: { onInquiry: () => void }) {
  const { theme, setTheme } = useSiteTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  return <><div className="utility"><div className="shell utility-inner"><span className="status"><i/> 24/7 SUPPORT · 99.9% OPERATIONAL</span><span className="utility-right"><Link href="/contact">Client portal <ArrowUpRight size={13}/></Link><a href="tel:+18005550199"><Phone size={13}/> +1 (800) 555 0199</a></span></div></div><header className="site-header shell"><Brand/><nav className={`desktop-nav ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Main navigation">{navigation.map(item => <div key={item.href} className={`nav-item ${openMenu === item.label ? 'active' : ''}`} onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}><Link href={item.href} onClick={() => setMobileOpen(false)}>{item.label}<ChevronDown size={13}/></Link><ul className="menu-level"><li><Link href={item.href} onClick={() => setMobileOpen(false)}>Explore {item.label}<ArrowUpRight size={13}/></Link></li><li><Link href="/contact" onClick={() => setMobileOpen(false)}>Talk to a specialist<ArrowUpRight size={13}/></Link></li></ul></div>)}</nav><div className="header-actions"><button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button><button className="btn btn-small btn-primary inquiry-header" onClick={onInquiry}>Let’s talk <ArrowUpRight size={15}/></button><button className="mobile-menu" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={19}/> : <Menu size={19}/>}</button></div></header></>;
}

function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer-main"><div className="footer-brand"><Brand/><p>Technology that moves your business forward. Let’s make what’s next work for you.</p><a href="mailto:hello@techtycoons.com">hello@techtycoons.com <ArrowUpRight size={15}/></a></div><div className="footer-col"><h4>EXPLORE</h4><Link href="/solutions">Solutions</Link><Link href="/hardware">Hardware</Link><Link href="/stories">Success stories</Link><Link href="/team">Our team</Link></div><div className="footer-col"><h4>WHAT WE DO</h4><Link href="/solutions">Infrastructure</Link><Link href="/solutions">Cloud platforms</Link><Link href="/solutions">Cybersecurity</Link><Link href="/hardware">Enterprise hardware</Link></div><div className="footer-col"><h4>GET IN TOUCH</h4><Link href="/contact">Start a project</Link><Link href="/contact">Talk to a specialist</Link><Link href="/contact">Partner with us</Link><a href="tel:+18005550199">+1 (800) 555 0199</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Tech Tycoons. All rights reserved.</span><div><Link href="/resources">Privacy</Link><Link href="/resources">Terms</Link><Link href="/resources">Accessibility</Link></div><Link href="#top" className="back-top">Back to top <ArrowDown size={13}/></Link></div></div></footer>;
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [modalOpen, setModalOpen] = useState(false);
  return <ThemeContext.Provider value={{ theme, setTheme, openInquiry: () => setModalOpen(true) }}><main data-theme={theme} id="top"><Header onInquiry={() => setModalOpen(true)}/>{children}<Footer/>{modalOpen && <InquiryModal close={() => setModalOpen(false)}/>}</main></ThemeContext.Provider>;
}
