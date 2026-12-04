"use client";
import { useEffect, useState } from "react";

const scenes = [
 {id:"welcome",n:"01",label:"WELCOME TO CAMWOOD",title:<>A new way to <em>come home.</em></>,text:"Step inside a world shaped by thoughtful design, considered details and doors made to be part of everyday life.",image:"/assets/img/ad23bfa001.jpg",action:"Explore the collections",href:"/collections.html"},
 {id:"showroom",n:"02",label:"THE SHOWROOM",title:<>Discover the <em>Camwood experience.</em></>,text:"Move through the showroom and explore real photographs of the spaces, products and details.",image:"/assets/img/19294b29d6.jpg",action:"Explore the showroom",href:"#doors"},
 {id:"doors",n:"03",label:"DOOR COLLECTION",title:<>Make an entrance <em>that feels yours.</em></>,text:"Explore real door designs, from refined contemporary surfaces to rich statement entrances.",image:"/assets/img/31347ad698.jpg",action:"Browse door collections",href:"/collections.html"},
 {id:"membrane",n:"04",label:"MEMBRANE DOORS",title:<>A finish for every <em>kind of home.</em></>,text:"See the colour, texture and finish of the door collection through product photography.",image:"/assets/img/f1ce4b9132.jpg",action:"View collections",href:"/collections.html"},
 {id:"designer",n:"05",label:"DESIGNER & TEXTURE DOORS",title:<>Designed to make <em>an impression.</em></>,text:"Explore distinctive patterns, surface details and contemporary door styles.",image:"/assets/img/cf1ba8678a.jpg",action:"Discover designs",href:"/collections.html"},
 {id:"digital",n:"06",label:"DIGITAL & GLASS DETAILS",title:<>Modern details. <em>Thoughtful design.</em></>,text:"Discover doors that bring together material, glass and modern functionality.",image:"/assets/img/a54ab0e5d7.jpg",action:"Explore more designs",href:"/collections.html"},
 {id:"windows",n:"07",label:"WINDOW COLLECTION",title:<>A wider view of <em>beautiful spaces.</em></>,text:"Explore window styles alongside the Camwood door range.",image:"/assets/img/6ad6837583.jpg",action:"Talk to our team",href:"/contact.html"},
 {id:"panels",n:"08",label:"WALL & DECORATIVE PANELS",title:<>Bring walls into <em>the design story.</em></>,text:"Discover decorative panel ideas, surface patterns and finishes that complement doors and interiors.",image:"/assets/img/8ae91e8468.jpg",action:"Ask about panels",href:"/contact.html"},
 {id:"materials",n:"09",label:"MATERIALS & FINISHES",title:<>Look closer at <em>the details.</em></>,text:"Explore textures, grains, colours and material finishes that shape the final look.",image:"/assets/img/93986eee76.jpg",action:"Discuss finishes",href:"/contact.html"},
 {id:"craft",n:"10",label:"CRAFTSMANSHIP",title:<>Made with care. <em>Finished with purpose.</em></>,text:"A closer look at the details, fittings and workmanship behind every design.",image:"/assets/img/808ee48cbf.jpg",action:"Discover Camwood",href:"/about.html"},
 {id:"projects",n:"11",label:"PROJECTS & INSPIRATION",title:<>Ideas brought <em>to life.</em></>,text:"See how doors, windows and finishes come together in completed spaces.",image:"/assets/img/073e48e02b.jpg",action:"View projects",href:"/portfolio.html"},
 {id:"visit",n:"12",label:"YOUR CAMWOOD JOURNEY",title:<>Let’s create your <em>space.</em></>,text:"Have a design in mind? Speak with the Camwood team about doors, windows, panels and finishes.",image:"/assets/img/2deeb0d65a.jpg",action:"Enquire on WhatsApp",href:"https://wa.me/919580466287"}
];

export default function ShowroomExperience(){
 const [active,setActive]=useState(0);
 useEffect(()=>{
   const nodes=[...document.querySelectorAll("[data-scene]")];
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(Number(entry.target.dataset.index));}),{threshold:.45});
   nodes.forEach(n=>observer.observe(n));
   const onScroll=()=>{const h=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty("--progress",h>0?String(window.scrollY/h):"0");document.getElementById("siteNav")?.classList.toggle("solid",window.scrollY>60);};
   window.addEventListener("scroll",onScroll,{passive:true});onScroll();
   return()=>{observer.disconnect();window.removeEventListener("scroll",onScroll);};
 },[]);
 return <>
  <div className="progress" aria-hidden="true"/>
  <header className="nav" id="siteNav">
   <a className="brand" href="/"><img src="/assets/img/85e53ebc85.png" alt="Camwood – Khusi Designer Doors and Windows"/></a>
   <nav className="navlinks"><a href="/">Home</a><a href="/collections.html">Collections</a><a href="/portfolio.html">Portfolio</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav>
   <a className="navcta" href="https://wa.me/919580466287">Enquire Now&nbsp; →</a>
   <button className="menu" aria-label="Open collections" onClick={()=>location.href="/collections.html"}>☰</button>
  </header>
  <nav className="walk-progress" aria-label="Showroom sections">{scenes.map((s,i)=><a key={s.id} className={active===i?"current":""} href={"#"+s.id} aria-label={s.label}/>)}</nav>
  <main>
   {scenes.map((s,i)=><section key={s.id} id={s.id} data-scene data-index={i} className={"scene"+(i===0?" active":"")} style={{"--scene-image":'url("'+s.image+'")'}}>
    <div className="chapter"><strong>{s.n}</strong> / {String(scenes.length).padStart(2,"0")}</div>
    <div className="copy"><p className="eyebrow">{s.label}</p>{i===0?<h1>{s.title}</h1>:<h2>{s.title}</h2>}<p>{s.text}</p><a className="primary" href={s.href}>{s.action} <span aria-hidden="true">↗</span></a>{i===0&&<a className="secondary" href="#showroom">Scroll to enter ↓</a>}</div>
    <div className="scene-count">CAMWOOD&nbsp; · &nbsp;KHUSI DESIGNER DOORS & WINDOWS</div><div className="scroll-note">Scroll to explore ↓</div>
   </section>)}
   <section className="endcap"><div><p className="eyebrow">THE CAMWOOD EXPERIENCE</p><h2>Designed around the way <em>you live.</em></h2><p>Explore doors, windows, decorative panels, materials and finishes. Get in touch with the Camwood team.</p><a className="primary" href="/contact.html">Plan your visit&nbsp; ↗</a></div></section>
  </main>
  <footer className="footer"><div className="footer-top"><div><strong>CAMWOOD</strong><p>Khusi Designer Doors & Windows</p></div><div><p><a href="tel:+919580466287">+91 95804 66287</a><br/><a href="mailto:camwoodshowroom@gmail.com">camwoodshowroom@gmail.com</a></p></div><div><p><a href="/collections.html">Collections</a><br/><a href="/about.html">About Camwood</a><br/><a href="/contact.html">Contact</a><br/><a href="/admin.html">Admin login</a></p></div></div><div className="footer-bottom">© {new Date().getFullYear()} Camwood. All rights reserved.</div></footer>
 </>;
}
