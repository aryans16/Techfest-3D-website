import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';

function App() {
  useEffect(() => {
    const lenis = new Lenis();
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen text-brand-text font-sans selection:bg-white/20 selection:text-white">
      <div className="noise-overlay"></div>
      <Scene />
      <Overlay />
    </main>
  );
}

export default App;
