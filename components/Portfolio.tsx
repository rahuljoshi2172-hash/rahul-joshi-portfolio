"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Sun, Moon, Menu, X, Mail, Phone, MapPin, Linkedin, Sparkles, Target, Layers, TrendingUp, Send, CheckCircle2 } from "lucide-react";
import { content, SHOW_CV_BUTTON } from "@/data/content";
const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false, loading: () => <div className="absolute inset-0 bg-gradient-to-br from-purple/20 to-coral/10"/> });

function Reveal({children, className=""}:{children:React.ReactNode,className?:string}) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add("visible");io.disconnect()}},{threshold:.12});io.observe(el);return()=>io.disconnect()},[]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
function SectionHead({kicker,title,copy}:{kicker:string,title:React.ReactNode,copy?:string}) {
  return <div><span className="section-kicker">{kicker}</span><h2 className="section-title">{title}</h2>{copy&&<p className="section-copy">{copy}</p>}</div>;
}
function CVButton({outline=false}:{outline?:boolean}) {
  if(!SHOW_CV_BUTTON)return null;
  return <a className={`btn ${outline?"btn-outline":"btn-primary"}`} href={content.cvPath} download><Download size={15}/> Download CV</a>;
}
export default function Portfolio(){
  const [dark,setDark]=useState(true),[menu,setMenu]=useState(false),[sent,setSent]=useState(false);
  const reduced=useReducedMotion();
  useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light"},[dark]);
  useEffect(()=>{if(reduced)return;const els=document.querySelectorAll(".tilt");const handlers:Array<()=>void>=[];els.forEach((node)=>{const el=node as HTMLElement;const move=(e:Event)=>{const m=e as MouseEvent;const r=el.getBoundingClientRect();const x=(m.clientX-r.left)/r.width-.5;const y=(m.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) translateY(-4px)`};const leave=()=>{el.style.transform=""};el.addEventListener("mousemove",move);el.addEventListener("mouseleave",leave);handlers.push(()=>{el.removeEventListener("mousemove",move);el.removeEventListener("mouseleave",leave)})});return()=>handlers.forEach(fn=>fn())},[reduced]);
  const nav=["About","Experience","Skills","Projects","Highlights","Education","Contact"];
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent(String(d.get("subject")||"Portfolio enquiry"));const body=encodeURIComponent(`Hi Rahul,\n\n${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`);window.location.href=`mailto:${content.email}?subject=${subject}&body=${body}`;setSent(true)};
  return <main>
    <div className="nav-shell"><nav className="container nav glass">
      <a href="#home" className="brand-mark" aria-label="Rahul Joshi home">RJ<span className="gradient-text">.</span></a>
      <div className="nav-links">{nav.map(n=><a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
      <div className="mobile-menu"><button className="theme-toggle" onClick={()=>setDark(!dark)} aria-label="Toggle colour theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button><button className="theme-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X size={16}/>:<Menu size={16}/>}</button></div>
      <div className="hidden sm:flex items-center gap-3"><button className="theme-toggle" onClick={()=>setDark(!dark)} aria-label="Toggle colour theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button><CVButton/></div>
      {menu&&<div className="absolute top-full left-0 right-0 mt-2 p-5 rounded-2xl glass flex flex-col gap-4 sm:hidden">{nav.map(n=><a key={n} href={`#${n.toLowerCase()}`} onClick={()=>setMenu(false)}>{n}</a>)}<CVButton/></div>}
    </nav></div>

    <section id="home" className="hero relative overflow-hidden">
      <ThreeScene/>
      <div className="container hero-grid">
        <div>
          <span className="section-kicker">AD OPERATIONS · DIGITAL GROWTH</span>
          <motion.h1 initial={reduced?false:{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>Rahul<br/><span className="gradient-text">Joshi.</span></motion.h1>
          <p className="text-sm sm:text-base font-bold tracking-wide text-white/90">{content.role}</p>
          <p className="text-xs text-white/55 mt-2">{content.descriptor}</p>
          <p className="hero-lead mt-6">{content.headline} {content.intro}</p>
          <div className="flex flex-wrap gap-3 mt-8"><a href="#projects" className="btn btn-primary">Explore my work <ArrowUpRight size={15}/></a><a href="#contact" className="btn border border-white/20 text-white">Let's connect</a><CVButton outline/></div>
          <div className="hero-meta"><span>⌖ {content.location}</span><span>✦ 2.5 years experience</span></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-glow"/>
          <div className="portrait-ring"/>
          <div className="portrait-card tilt"><Image src={content.portraitPath} alt="Rahul Joshi Perikala, Ad Operations Specialist" width={1254} height={1254} priority sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 465px"/></div>
          <div className="float-label glass hero-label-one">PROGRAMMATIC<br/><span className="text-coral">CAMPAIGN SPECIALIST</span></div>
          <div className="float-label glass hero-label-two">EMPLOYEE OF THE YEAR<br/><span className="text-coral">2026 · AD REFRESH MEDIA</span></div>
        </div>
      </div>
      <div className="scroll-cue flex items-center gap-2">Scroll to explore <ArrowDown size={12}/></div>
    </section>

    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal><div className="about-visual tilt"><div className="about-orb"/><Image src={content.portraitPath} alt="Rahul Joshi Perikala, Ad Operations Specialist" fill sizes="(max-width: 850px) 90vw, 440px" style={{objectFit:"cover"}}/></div></Reveal>
        <Reveal><div><SectionHead kicker="A LITTLE ABOUT ME" title={<>Strategy meets <span className="gradient-text">execution.</span></>}/>
          <p className="about-copy">{content.profile}</p>
          <div className="grid grid-cols-3 gap-3 mt-7"><div className="mini-stat"><strong>2.5 yrs</strong><span>Experience</span></div><div className="mini-stat"><strong>3</strong><span>Ad platforms</span></div><div className="mini-stat"><strong>3</strong><span>Languages</span></div></div>
          <div className="flex flex-wrap gap-2 mt-6">{content.languages.map(x=><span key={x} className="skill-pill">{x}</span>)}</div>
        </div></Reveal>
      </div>
    </section>

    <section id="experience" className="section bg-[linear-gradient(180deg,transparent,rgba(107,91,149,.06),transparent)]">
      <div className="container"><Reveal><SectionHead kicker="WHERE I'VE MADE AN IMPACT" title={<>Experience & <span className="gradient-text">execution.</span></>} copy="A mix of global campaign operations and hands-on digital marketing for local businesses."/></Reveal>
        <div className="timeline">{content.experience.map((job,i)=><Reveal key={job.role}><article className="timeline-item glass tilt">
          <div className="timeline-top"><div><span className="timeline-date">{job.period}</span><h3 className="font-display font-extrabold text-xl mt-2">{job.role}</h3><p className="text-sm text-purple mt-1">{job.company} · {job.client}</p></div>{job.current&&<span className="skill-pill self-start">Current role</span>}</div>
          <ul className="mt-5">{job.bullets.map(b=><li key={b}>{b}</li>)}</ul>
        </article></Reveal>)}</div>
      </div>
    </section>

    <section id="skills" className="section">
      <div className="container"><Reveal><SectionHead kicker="WHAT I BRING TO THE TABLE" title={<>Skills built for <span className="gradient-text">performance.</span></>} copy="A practical toolkit spanning ad platforms, campaign operations, optimization and digital growth."/></Reveal>
        <div className="skills-grid">{content.skillGroups.map((g,i)=><Reveal key={g.title}><article className="skill-card glass tilt"><div className="w-11 h-11 rounded-2xl grid place-items-center bg-purple/10 text-purple">{i===0?<Layers/>:i===1?<Target/>:i===2?<TrendingUp/>:<Sparkles/>}</div><h3>{g.title}</h3><div className="skill-pills">{g.items.map(s=><span key={s} className="skill-pill">{s}</span>)}</div></article></Reveal>)}</div>
      </div>
    </section>

    <section id="projects" className="section bg-[linear-gradient(180deg,transparent,rgba(247,202,201,.10),transparent)]">
      <div className="container"><Reveal><SectionHead kicker="SELECTED WORK & INITIATIVES" title={<>Projects with <span className="gradient-text">purpose.</span></>} copy="A selection of work themes and initiatives. Concept projects are clearly labelled; add verified campaign details as they become available."/></Reveal>
        <Reveal className="campaign-flow-wrap">
          <div className="campaign-flow-heading"><span className="section-kicker">HOW A CAMPAIGN COMES TOGETHER</span><p>A quick visual guide to the work behind each campaign.</p></div>
          <ol className="campaign-flow" aria-label="Campaign workflow: plan, launch, optimize, report">
            {[{step:"01",title:"Plan",note:"Audience · budget · goals",kind:"plan"},{step:"02",title:"Launch",note:"Build · traffic · QA",kind:"launch"},{step:"03",title:"Optimize",note:"Pacing · bids · creative",kind:"optimize"},{step:"04",title:"Report",note:"Results · insights · next steps",kind:"report"}].map((item,i)=><li key={item.step} className={`flow-step flow-${item.kind}`}>
              <span className="flow-number">{item.step}</span><div className="flow-object" aria-hidden="true"><span/><span/><span/></div>
              <h3>{item.title}</h3><p>{item.note}</p>{i<3&&<span className="flow-connector" aria-hidden="true">→</span>}
            </li>)}
          </ol>
        </Reveal>
        <div className="project-grid">{content.projects.map((p,i)=><Reveal key={p.number}><article className="project-card glass tilt">
          <div className={`project-art project-art-${p.visual}`} aria-hidden="true"><div className="project-art-object">{p.visual==="bars"?<div className="project-bars">{[35,58,80,100].map((h,j)=><span key={j} style={{height:`${h}%`}}/>)}</div>:p.visual==="target"?<div className="project-target"><span><i/></span></div>:p.visual==="orbit"?<div className="project-orbit"><i/><i/><b/><b/></div>:<div className="project-flow">{[1,2,3].map(k=><span key={k}>{k}</span>)}</div>}</div></div>
          <div className="project-body"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><p className="!text-xs !font-bold !text-green mt-3">{p.outcome}</p><div className="project-tools">{p.tools.map(t=><span key={t}>{t}</span>)}</div></div>
        </article></Reveal>)}</div>
      </div>
    </section>

    <section id="highlights" className="section highlights">
      <div className="container"><Reveal><span className="section-kicker">MILESTONES THAT MATTER</span><h2 className="section-title">Progress, backed by <span className="gradient-text">recognition.</span></h2><p className="max-w-xl text-sm leading-7 text-white/60">A few milestones that reflect my experience and professional journey.</p></Reveal>
        <div className="highlight-grid">{content.highlights.map((h,i)=><Reveal key={h.label}><div className="highlight-card"><div className="highlight-value">{h.value}<span className="text-2xl">{h.suffix}</span></div><p>{h.label}</p></div></Reveal>)}</div>
      </div>
    </section>

    <section id="education" className="section">
      <div className="container"><Reveal><SectionHead kicker="FOUNDATIONS & CONTINUOUS LEARNING" title={<>Education & <span className="gradient-text">certifications.</span></>}/></Reveal>
        <div className="education-grid"><Reveal><div className="education-card glass h-full"><span className="section-kicker">EDUCATION</span><h3 className="font-display text-2xl font-extrabold mt-5">{content.education.degree}</h3><p className="text-sm text-purple mt-3">{content.education.institution}</p><p className="text-xs text-muted mt-1">{content.education.affiliation}</p><div className="mt-6 text-xs text-muted">{content.education.period}</div></div></Reveal>
          <Reveal><div className="education-card glass"><span className="section-kicker">CERTIFICATIONS & TRAINING</span><div className="cert-list">{content.certifications.map(c=><div className="cert-item" key={c.title}><strong>{c.title}</strong><span>{c.issuer}</span></div>)}</div></div></Reveal>
        </div>
      </div>
    </section>

    <section id="contact" className="section contact-section grid-dots">
      <div className="container"><Reveal><SectionHead kicker="HAVE A PROJECT IN MIND?" title={<>Let's create some <span className="gradient-text">momentum.</span></>} copy="Whether you're looking for campaign support, digital growth or a conversation about opportunities, I'd be glad to connect."/></Reveal>
        <div className="contact-grid"><Reveal><div className="contact-card glass"><h3 className="font-display font-extrabold text-xl mb-3">Get in touch</h3><p className="text-sm text-muted leading-7 mb-4">Reach out directly through any of these channels.</p>
          <a className="contact-line" href={content.emailLink}><Mail className="text-coral" size={18}/>{content.email}</a><a className="contact-line" href={content.phoneLink}><Phone className="text-coral" size={18}/>{content.phone}</a><div className="contact-line"><MapPin className="text-coral" size={18}/>{content.location}</div><a className="contact-line" href={content.linkedin} target="_blank" rel="noreferrer"><Linkedin className="text-coral" size={18}/>LinkedIn profile <ArrowUpRight size={14}/></a>
          <div className="mt-7"><CVButton/></div>
        </div></Reveal>
        <Reveal><form className="contact-card glass contact-form" onSubmit={submit}><h3 className="font-display font-extrabold text-xl mb-1">Send a message</h3><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Your email" required/><input name="subject" placeholder="Subject"/><textarea name="message" placeholder="Tell me a little about what you have in mind..." required/><button className="btn btn-primary justify-self-start" type="submit"><Send size={15}/> Send message</button>{sent&&<p className="text-xs text-green flex items-center gap-2"><CheckCircle2 size={14}/> Your email app should open with your message ready to send.</p>}<p className="text-[10px] text-muted">This form opens your default email application; it does not store submissions.</p></form></Reveal></div>
      </div>
    </section>
    <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} Rahul Joshi Perikala. Built with purpose.</span><span>Programmatic advertising · Performance marketing · Digital growth</span><a href="#home" className="text-coral">Back to top ↑</a></div></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person","name":content.name,"jobTitle":content.role,"email":content.email,"telephone":content.phone,"address":{"@type":"PostalAddress","addressLocality":"Guntur","addressRegion":"Andhra Pradesh","addressCountry":"IN"},"url":content.linkedin,"sameAs":[content.linkedin],"image":"https://your-domain.vercel.app/images/rahul-portrait.png"})}}/>
  </main>;
}
