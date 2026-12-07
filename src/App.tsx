import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ArrowDown, ArrowUpRight, Command, Fingerprint, Globe2, Layers3, Menu, Network, Orbit, Radar, RadioTower, ScanLine, Search, Shield, X } from 'lucide-react';

const records = [
  { id: 'SIG-0842', title: 'Unusual infrastructure shift', region: 'Northern Europe', category: 'Infrastructure', status: 'Monitoring', intensity: 92 },
  { id: 'SIG-0839', title: 'Emerging network cluster', region: 'East Asia', category: 'Network', status: 'Elevated', intensity: 78 },
  { id: 'SIG-0835', title: 'Cross-region activity pattern', region: 'North America', category: 'Activity', status: 'Analyzing', intensity: 64 },
];
const metrics = [
  { label: 'NODES OBSERVED', value: '2,481,093', delta: '+12.8%', icon: Network },
  { label: 'ACTIVE SIGNALS', value: '08,429', delta: '+4.2%', icon: RadioTower },
  { label: 'REGIONS MAPPED', value: '194', delta: 'GLOBAL', icon: Globe2 },
  { label: 'SYSTEM UPTIME', value: '99.98%', delta: 'OPTIMAL', icon: Activity },
];
const capabilities = [
  { n: '01', icon: Radar, title: 'Signal intelligence', copy: 'Surface meaningful patterns from an ocean of digital noise. Every signal gets context, a location, and a traceable history.' },
  { n: '02', icon: Network, title: 'Connected perspective', copy: 'See relationships that remain invisible in isolated datasets. Connect entities, events, and emerging clusters in one view.' },
  { n: '03', icon: ScanLine, title: 'Deep observation', copy: 'Move from the global picture to the smallest detail without losing the context that makes it matter.' },
  { n: '04', icon: Shield, title: 'Clarity by design', copy: 'A considered interface, transparent indicators, and a disciplined approach to the way information is presented.' },
];
const bars = [24,34,29,48,39,61,52,44,69,58,77,63,82,70,91,72,86,66,94,78,88,68,98,82,73,91,77,100,83,94,72,88,66,81,59,75,62,89,70,96];

function Label({ n, children }: { n: string; children: string }) {
  return <div className="section-label"><span>{n}</span><i />{children}</div>;
}

function Globe() {
  return <div className="globe-stage" aria-label="Abstract digital globe visualization">
    <div className="globe-halo" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
    <div className="globe"><div className="globe-grid" />
      <svg className="globe-land" viewBox="0 0 440 440" role="img" aria-label="Stylized world map">
        <defs><linearGradient id="landGlow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6affc3" stopOpacity=".8"/><stop offset="1" stopColor="#00a978" stopOpacity=".18"/></linearGradient></defs>
        <g fill="url(#landGlow)" stroke="#54efb1" strokeOpacity=".4" strokeWidth="1.2">
          <path d="M65 112l21-18 29 4 13 17 31 3 12 19-13 17-24 3-10 22-20 6-9 25-18-5-9-25-22-12-4-24-15-9 4-17z"/>
          <path d="M151 220l22 7 15 25-4 28-13 20-5 33-16 28-12-18-2-31-13-23 7-34z"/>
          <path d="M220 91l22-14 29 7 10 15 28-3 21 15 31 2 20 18-8 16-30 1-15 17-29-5-11 17-21-7-14 15-24-11-9-25-22-7-4-25z"/>
          <path d="M238 194l24-9 26 11 17 29-6 31-16 19-6 38-22 26-16-16-3-34-16-28 7-32z"/>
          <path d="M332 267l24-9 25 12 9 22-17 17-27-4-17-17z"/>
          <path d="M177 73l13-12 20 5 5 15-17 11-16-5z"/>
        </g>
        <g fill="#b5ffdf"><circle cx="112" cy="142" r="3"/><circle cx="151" cy="179" r="2.5"/><circle cx="277" cy="131" r="3"/><circle cx="304" cy="224" r="3"/><circle cx="252" cy="277" r="2.5"/><circle cx="359" cy="284" r="2.5"/></g>
        <g stroke="#63ffc0" strokeWidth="1" opacity=".48" fill="none"><path d="M112 142Q220 25 304 224"/><path d="M151 179Q225 340 359 284"/><path d="M277 131Q190 220 252 277"/></g>
      </svg><div className="globe-scan" />
    </div>
    <div className="globe-point point-a"><i/><span>NODE 08.42</span></div><div className="globe-point point-b"><i/><span>LIVE TRACE</span></div><div className="globe-point point-c"><i/><span>REGION 04</span></div>
    <div className="globe-coordinates">34 DEG 03 N / 118 DEG 14 W</div><div className="globe-caption"><span className="pulse-dot"/> GLOBAL FIELD / ACTIVE</div>
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All signals');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = useMemo(() => records.filter(s => (activeTab === 'All signals' || s.category === activeTab) && (s.title + s.region + s.id).toLowerCase().includes(query.toLowerCase())), [activeTab, query]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(v => !v); }
      if (e.key === 'Escape') { setSearchOpen(false); setMenuOpen(false); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => { document.body.style.overflow = searchOpen || menuOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [searchOpen, menuOpen]);

  return <div className="site-shell">
    <div className="announcement"><span className="announcement-dot"/> OBSIDIAN NEXUS / FIELD INTERFACE 01.0 <span className="announcement-right">AN EXPERIMENT IN DIGITAL INTELLIGENCE <ArrowUpRight size={12}/></span></div>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Obsidian Nexus home"><span className="brand-mark"><i/><i/><i/><i/></span><span>OBSIDIAN<span className="brand-light">NEXUS</span></span></a>
      <nav className="desktop-nav"><a href="#intelligence">Intelligence</a><a href="#signals">Live signals</a><a href="#capabilities">Capabilities</a><a href="#about">Manifesto</a></nav>
      <div className="nav-actions"><button className="search-trigger" onClick={() => setSearchOpen(true)}><Search size={14}/><span>Quick search</span><kbd>CTRL K</kbd></button><a className="nav-cta" href="#signals">Enter the field <ArrowUpRight size={14}/></a><button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{[['Intelligence','#intelligence'],['Live signals','#signals'],['Capabilities','#capabilities'],['Manifesto','#about']].map(([t,h])=><a key={h} href={h} onClick={() => setMenuOpen(false)}>{t}<ArrowUpRight size={16}/></a>)}</motion.div>}</AnimatePresence>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.1}}><span className="eyebrow-line"/> A NEW PERSPECTIVE ON THE DIGITAL WORLD</motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.15}}>THE WORLD<br/>IS <span className="outline-word">CONNECTED.</span><br/><span className="green-word">SEE HOW.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.35}}>A living window into the patterns, signals, and connections shaping our digital landscape. Look closer. Understand more.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.48}}><a className="button-primary" href="#intelligence">Explore the platform <ArrowUpRight size={16}/></a><a className="button-quiet" href="#about"><span className="play-icon"><ArrowDown size={14}/></span> Discover our perspective</a></motion.div>
          <motion.div className="hero-footnote" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}><span>01 / 04</span><i/><span>OBSERVE WITHOUT LIMITS</span></motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.25}}><div className="visual-topline"><span><span className="pulse-dot"/> GLOBAL OBSERVATION</span><span>LAT 00.000 / LNG 00.000</span></div><Globe/><div className="visual-bottomline"><span>FIG 001 / CONNECTED WORLD</span><span>ROTATION / 360 DEG <Orbit size={13}/></span></div></motion.div>
        <div className="hero-index">NO. 001 <span>/</span> FIELD NOTES</div>
      </section>

      <section className="ticker" aria-label="Platform principles"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><div className="ticker-group" key={i}>{['OBSERVE DEEPER','CONNECT THE DOTS','FIND THE SIGNAL','THINK IN SYSTEMS','SEE THE UNSEEN'].map(t=><span key={t}>{t}<b>*</b></span>)}</div>)}</div></section>

      <section className="intelligence section-wrap" id="intelligence">
        <div className="section-heading"><div><Label n="01">THE INTELLIGENCE LAYER</Label><h2>TURN COMPLEXITY<br/>INTO <span>CLARITY.</span></h2></div><p>Not another dashboard. A different way to see the bigger picture, designed to make complexity feel navigable and information feel meaningful.</p></div>
        <div className="metrics-grid">{metrics.map((m,i)=><motion.div className="metric-card" key={m.label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="metric-top"><m.icon size={17}/><span>0{i+1}</span></div><div className="metric-value">{m.value}</div><div className="metric-bottom"><span>{m.label}</span><b>{m.delta}</b></div></motion.div>)}</div>
        <div className="intelligence-note"><div className="note-icon"><Layers3 size={19}/></div><p><strong>One connected picture.</strong> Bring fragmented observations into a single, coherent field of view. Context is not an extra layer; it is the point.</p><a href="#capabilities">How it works <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="signals-section" id="signals"><div className="section-wrap">
        <div className="section-heading signals-heading"><div><Label n="02">THE LIVE FIELD</Label><h2>READ THE<br/><span>UNDERCURRENT.</span></h2></div><div className="signals-intro"><span className="live-label"><i/> FIELD SIMULATION / ACTIVE</span><p>Explore a sample of the activity layer. These illustrative records demonstrate how observations can be organized and explored.</p></div></div>
        <div className="field-console">
          <div className="console-header"><div className="console-title"><span className="console-symbol"><Radar size={17}/></span><div><b>Signal observatory</b><small>GLOBAL ACTIVITY STREAM / SAMPLE DATA</small></div></div><div className="console-status"><span className="pulse-dot"/> SYSTEM NOMINAL <span className="console-divider"/> <span>UTC 02:14:08</span></div></div>
          <div className="console-metrics"><div><small>OBSERVATIONS / 24H</small><b>18,294</b><span>+8.4% <ArrowUpRight size={12}/></span></div><div><small>ANOMALY INDEX</small><b>0.084</b><span>WITHIN RANGE</span></div><div><small>NETWORK DENSITY</small><b>76.2%</b><span>+2.1% <ArrowUpRight size={12}/></span></div><div className="activity-chart"><small>ACTIVITY / LAST 40 INTERVALS</small><div className="bars">{bars.map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div></div>
          <div className="stream-toolbar"><div className="tabs">{['All signals','Infrastructure','Network','Activity'].map(t=><button key={t} className={activeTab===t?'active':''} onClick={() => setActiveTab(t)}>{t}</button>)}</div><label className="stream-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Filter observations..."/></label></div>
          <div className="signal-list">{filtered.map(s=><button className={'signal-row '+(selected===s.id?'selected':'')} key={s.id} onClick={() => setSelected(selected===s.id?null:s.id)}><span className="signal-id">{s.id}</span><span className="signal-name"><b>{s.title}</b><small>{s.region}</small></span><span className="signal-category">{s.category}</span><span className="signal-intensity"><i><b style={{width:s.intensity+'%'}}/></i>{s.intensity}</span><span className={'signal-status status-'+s.status.toLowerCase()}>{s.status}</span><ArrowUpRight size={15}/></button>)}
          {filtered.length===0&&<div className="empty-state">No observations match this filter.</div>}</div>
          <div className="console-footer"><span>SHOWING {filtered.length.toString().padStart(2,'0')} OF 03 SAMPLE OBSERVATIONS</span><span>DATASET: SYNTHETIC / FOR DEMONSTRATION</span></div>
          <AnimatePresence>{selected&&<motion.div className="signal-detail" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><div><span>SELECTED OBSERVATION</span><b>{records.find(s=>s.id===selected)?.title}</b></div><p>This sample record illustrates a traceable observation with regional context, category classification, and a relative intensity indicator. It is not a live threat assessment.</p><button onClick={() => setSelected(null)}><X size={14}/> Close detail</button></motion.div>}</AnimatePresence>
        </div>
        <div className="demo-disclaimer"><span className="info-icon">i</span> All figures and observations on this page are illustrative sample data. No live intelligence feed is connected.</div>
      </div></section>

      <section className="capabilities section-wrap" id="capabilities"><div className="section-heading"><div><Label n="03">BUILT TO REVEAL</Label><h2>FOUR WAYS TO<br/><span>SEE DIFFERENTLY.</span></h2></div><p>Good intelligence is not about collecting more. It is about seeing relationships, recognizing context, and asking better questions.</p></div>
        <div className="capability-grid">{capabilities.map((c,i)=><motion.article className="capability-card" key={c.n} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="capability-top"><span>{c.n} / 04</span><c.icon size={21}/></div><h3>{c.title}</h3><p>{c.copy}</p><div className="capability-bottom"><span>EXPLORE CAPABILITY</span><ArrowUpRight size={15}/></div></motion.article>)}</div>
      </section>

      <section className="manifesto" id="about"><div className="manifesto-inner section-wrap"><Label n="04">A DIFFERENT POINT OF VIEW</Label><div className="manifesto-quote">THE SIGNAL WAS<br/>ALWAYS THERE.<br/><span>YOU JUST NEEDED<br/>A BETTER LENS.</span></div><div className="manifesto-bottom"><p>Obsidian Nexus is an exploration of digital intelligence: a considered space for observing the systems, patterns, and connections behind an increasingly connected world.</p><div className="manifesto-stamp"><Fingerprint size={31}/><span>LOOK CLOSER.<br/>THINK CLEARER.</span></div></div><div className="manifesto-watermark">ON / 001</div></div></section>

      <section className="closing section-wrap"><div className="closing-orbit"><div className="closing-core"><span>ON</span></div><i/><i/><i/></div><div className="closing-copy"><Label n="05">YOUR VIEW STARTS HERE</Label><h2>LOOK BEYOND<br/><span>THE OBVIOUS.</span></h2><p>Step into a more connected perspective. The field is open.</p><a className="button-primary" href="#top">Return to the surface <ArrowUpRight size={16}/></a></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#top"><span className="brand-mark"><i/><i/><i/><i/></span><span>OBSIDIAN<span className="brand-light">NEXUS</span></span></a><p>BEYOND WHAT YOU SEE.</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>COPYRIGHT 2026 OBSIDIAN NEXUS. AN INDEPENDENT DIGITAL EXPERIENCE.</span><span>DESIGNED & BUILT BY <b>VORNEX</b></span><span>FIELD INTERFACE 01.0</span></div></footer>

    <AnimatePresence>{searchOpen&&<motion.div className="search-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><motion.div className="search-modal" initial={{y:18,scale:.98}} animate={{y:0,scale:1}} exit={{y:12,scale:.98}}><div className="search-modal-top"><span><Command size={14}/> QUICK NAVIGATION</span><button onClick={() => setSearchOpen(false)}><X size={16}/></button></div><div className="search-input-wrap"><Search size={20}/><input autoFocus placeholder="Where would you like to go?" onChange={e=>setQuery(e.target.value)} value={query}/><kbd>ESC</kbd></div><div className="search-results"><small>JUMP TO SECTION</small>{[['Intelligence layer','#intelligence'],['Live signal observatory','#signals'],['Platform capabilities','#capabilities'],['Our manifesto','#about']].filter(([t])=>!query||t.toLowerCase().includes(query.toLowerCase())).map(([t,h])=><a href={h} key={h} onClick={() => {setSearchOpen(false);setQuery('')}}><span><ArrowUpRight size={15}/>{t}</span><span>ENTER</span></a>)}</div><div className="search-hint">OBSIDIAN NEXUS / NAVIGATION SYSTEM</div></motion.div></motion.div>}</AnimatePresence>
  </div>;
}
