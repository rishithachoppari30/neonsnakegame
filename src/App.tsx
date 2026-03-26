import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#ff00ff] selection:text-black overflow-x-hidden relative scanlines">
      <div className="static-bg"></div>
      
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col relative z-10 screen-tear">
        <header className="mb-12 text-center border-b-4 border-[#00ffff] pb-4">
          <h1 
            className="text-4xl md:text-6xl font-mono uppercase tracking-tighter text-white glitch-text"
            data-text="SYS.OP.TERMINAL"
          >
            SYS.OP.TERMINAL
          </h1>
          <p className="text-[#ff00ff] mt-4 font-sans text-2xl tracking-widest uppercase">
            [STATUS: AWAITING_INPUT] // GLITCH_PROTOCOL_ENGAGED
          </p>
        </header>

        <main className="flex-1 flex flex-col xl:flex-row items-start justify-center gap-12 xl:gap-24">
          <div className="w-full xl:w-1/2 flex justify-center xl:justify-end">
            <SnakeGame />
          </div>
          
          <div className="w-full xl:w-1/2 flex justify-center xl:justify-start">
            <MusicPlayer />
          </div>
        </main>

        <footer className="mt-12 text-center text-[#00ffff] text-xl font-sans border-t-4 border-[#ff00ff] pt-4">
          <p>INPUT_REQ: [W,A,S,D] OR [ARROWS] TO NAVIGATE. [SPACE] TO HALT.</p>
        </footer>
      </div>
    </div>
  );
}
