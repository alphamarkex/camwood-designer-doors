"use client";
import { useEffect, useState } from "react";
const scenes = [
 { id:"welcome", n:"01", label:"WELCOME TO CAMWOOD", title:<>A new way to <em>come home.</em></>, text:"Step inside a world shaped by thoughtful design, considered details and doors made to be part of everyday life.", image:"/assets/img/ad23bfa001.jpg", action:"Explore the collections", href:"/collections.html", door:true },
 { id:"showroom", n:"02", label:"THE SHOWROOM", title:<>Designed to be <em>experienced.</em></>, text:"Explore the Camwood world through real product imagery and discover the details that make every entrance feel considered.", image:"/assets/img/19294b29d6.jpg", action:"View the collection", href:"/collections.html" },
 { id:"craft", n:"03", label:"CRAFT & DETAIL", title:<>A closer look at <em>craftsmanship.</em></>, text:"From the surface and grain to the finish and fittings, every detail contributes to the character of a door.", image:"/assets/img/f1ce4b9132.jpg", action:"Discover Camwood", href:"/about.html" },
 { id:"doors", n:"04", label:"DOOR COLLECTIONS", title:<>Make the entrance <em>yours.</em></>, text:"Explore a range of door styles and find a design that feels right for your space, your architecture and your everyday life.", image:"/assets/img/31347ad698.jpg", action:"Browse doors", href:"/collections.html" },
 { id:"finishes", n:"05", label:"FINISHES & CHARACTER", title:<>Details that make a <em>difference.</em></>, text:"Look closer at the visual character of each design. Use the catalogue to explore available models and product details.", image:"/assets/img/cf1ba8678a.jpg", action:"Explore product details", href:"/collections.html" },
 { id:"windows", n:"06", label:"BEYOND THE DOOR", title:<>A complete view of <em>your space.</em></>, text:"Continue exploring the Camwood range, including doors, windows and design details for your home.", image:"/assets/img/a54ab0e5d7.jpg", action:"Talk to our team", href:"/contact.html" },
 { id:"visit", n:"07", label:"YOUR CAMWOOD JOURNEY", title:<>Let’s create your <em>entrance.</em></>, text:"Have a design in mind? Speak with the Camwood team to discuss your requirements and explore the next step.", image:"/assets/img/f5b9e40405.jpg", action:"Enquire on WhatsApp", href:"https://wa.me/919580466287" }
];
export default function ShowroomExperience(){
 const [active,setActive]=useState(0);
 useEffect(()=>{
   const nodes=[...document.querySelectorAll("[data-scene]")];
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const i=Number(entry.target.dataset.index);setActive(i);entry.target.classList.add("active");}}),{threshold:.48});
   nodes.forEach(n=>observer.observe(n));
   const onScroll=()=>{const h=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty("--progress",h>0?String(window.scrollY/h):"0");document.getElementById("siteNav")?.classList.toggle("solid",window.scrollY>60);};
   window.addEventListener("scroll",onScroll,{passive:true});onScroll();
   return()=>{observer.disconnect();window.removeEventListener("scroll",onScroll);};
 },[]);
 return <>
  <div className="progress" aria-hidden="true"/>
  <header className="nav" id="siteNav">
   <a className="brand" href="/"><img src="/assets/img/85e53ebc85.png" alt="Camwood – Khusi Designer Doors and Windows"/></a>
   <nav className="navlinks"><a href="/collections.html">Collections</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav>
   <a className="navcta" href="https://wa.me/919580466287">Enquire Now&nbsp; →</a>
   <button className="menu" aria-label="Open collections" onClick={()=>location.href="/collections.html"}>☰</button>
  </header>
  <main>
   {scenes.map((s,i)=><section key={s.id} id={s.id} data-scene data-index={i} className={"scene"+(i===0?" active":"")} style={{"--scene-image":'url("'+s.image+'")'}}>
    {s.door&&<div className="door-frame" aria-hidden="true"/>}
    <div className="chapter"><strong>{s.n}</strong> / 07</div>
    <div className="copy"><p className="eyebrow">{s.label}</p>{i===0?<h1>{s.title}</h1>:<h2>{s.title}</h2>}<p>{s.text}</p><a className="primary" href={s.href}>{s.action} <span aria-hidden="true">↗</span></a>{i===0&&<a className="secondary" href="#showroom">Scroll to enter ↓</a>}</div>
    <div className="scene-count">CAMWOOD&nbsp; · &nbsp;KHUSI DESIGNER DOORS & WINDOWS</div><div className="scroll-note">Scroll to explore ↓</div>
   </section>)}
   <section className="endcap"><div><p className="eyebrow">THE CAMWOOD EXPERIENCE</p><h2>Designed around the way <em>you live.</em></h2><p>Explore the collection, discover the details and get in touch with the Camwood team.</p><a className="primary" href="/contact.html">Plan your visit&nbsp; ↗</a></div></section>
  </main>
  <footer className="footer"><div className="footer-top"><div><strong>CAMWOOD</strong><p>Khusi Designer Doors & Windows</p></div><div><p><a href="tel:+919580466287">+91 95804 66287</a><br/><a href="mailto:camwoodshowroom@gmail.com">camwoodshowroom@gmail.com</a></p></div><div><p><a href="/collections.html">Collections</a><br/><a href="/about.html">About Camwood</a><br/><a href="/contact.html">Contact</a><br/><a href="/admin.html">Admin login</a></p></div></div><div className="footer-bottom">© {new Date().getFullYear()} Camwood. All rights reserved.</div></footer>
 </>;
}
