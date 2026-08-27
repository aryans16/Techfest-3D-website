import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Overlay() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;
    
    // Animate UI elements on scroll
    const elements = overlayRef.current.querySelectorAll('.reveal-ui');
    
    elements.forEach((el) => {
      gsap.fromTo(el, 
        { y: 60, opacity: 0, scale: 0.95 },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          duration: 1.2, 
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  return (
    <div id="overlay-container" ref={overlayRef} className="relative z-10 w-full text-brand-text overflow-hidden">
      
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 h-24 flex items-center justify-between px-8 md:px-16 z-50 pointer-events-none">
        <div className="font-sans font-bold text-xl tracking-widest pointer-events-auto cursor-pointer flex items-center gap-3">
          <img src="/logo.png" alt="Techfest Logo" className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">TECHFEST IITB</span>
        </div>
        <button className="pointer-events-auto px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all font-sans text-xs tracking-[0.2em] uppercase">
          Menu
        </button>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center p-8 md:p-16">
        <div className="max-w-4xl relative z-10 mt-20">
          <div className="reveal-ui inline-block px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md font-sans text-xs uppercase tracking-widest text-indigo-300 mb-8">
            IIT Bombay Presents
          </div>
          <h1 className="reveal-ui font-serif text-7xl md:text-[8.5rem] leading-[0.85] tracking-tight mb-8">
            Asia's Largest <br/>
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-400">Tech Festival.</span>
          </h1>
          <p className="reveal-ui font-sans text-lg md:text-xl text-white/60 max-w-xl font-light leading-relaxed">
            A celebration of science and technology. Experience cutting-edge exhibitions, high-octane competitions, and visionary lectures at the IIT Bombay campus.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="min-h-screen flex items-center justify-end p-8 md:p-16">
        <div className="max-w-xl reveal-ui group relative">
          {/* Glowing backdrop */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative p-10 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
              <span className="font-sans text-4xl font-bold text-cyan-400">01</span>
              <h2 className="font-serif text-4xl">The Ecosystem</h2>
            </div>
            <div className="flex flex-col gap-4 font-sans text-lg text-white/70 leading-relaxed mb-8">
              <p><strong>Robowars:</strong> Witness the ultimate metal-crushing showdown in the arena.</p>
              <p><strong>Technoholix:</strong> Where technology meets entertainment in mesmerizing night shows.</p>
              <p><strong>Exhibitions:</strong> Interact with the latest innovations, from AI robots to aerospace marvels from across the globe.</p>
            </div>
            <button className="font-sans text-sm tracking-[0.2em] uppercase flex items-center gap-4 group-hover:text-cyan-400 transition-colors">
              Explore Events
              <div className="w-8 h-px bg-white/30 group-hover:bg-cyan-400 group-hover:w-16 transition-all duration-500"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="min-h-screen flex items-center p-8 md:p-16">
        <div className="w-full max-w-6xl mx-auto reveal-ui">
          <h2 className="font-serif text-5xl md:text-7xl mb-16 text-center">The Scale of Techfest</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Colleges Represented', value: '2500+', color: 'from-pink-500 to-rose-400' },
              { label: 'International Presence', value: '500+', color: 'from-indigo-500 to-purple-400' },
              { label: 'Total Footfall', value: '175K+', color: 'from-cyan-500 to-blue-400' }
            ].map((stat, i) => (
              <div key={i} className="relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
                <div className="h-full bg-[#030014] rounded-xl p-8 flex flex-col items-center justify-center text-center">
                  <div className={`text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br ${stat.color} mb-4`}>
                    {stat.value}
                  </div>
                  <div className="font-sans text-sm uppercase tracking-widest text-white/50">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-8 md:p-16">
        <div className="reveal-ui relative group cursor-pointer">
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-indigo-500 to-cyan-500 rounded-full blur-2xl opacity-40 group-hover:opacity-75 transition duration-500"></div>
          <button className="relative px-12 py-6 rounded-full border border-white/20 bg-black/50 backdrop-blur-xl font-sans text-xl uppercase tracking-widest hover:scale-105 transition-transform duration-500">
            Register for Techfest
          </button>
        </div>
        <p className="reveal-ui mt-12 font-sans text-sm text-white/40 tracking-widest uppercase">
          See you at IIT Bombay
        </p>
      </section>
      
    </div>
  );
}
