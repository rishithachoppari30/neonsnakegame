import React, { useState, useEffect, useRef } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_0x01_NOISE",
    artist: "MECH_MIND",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "CORRUPT_DATA_STREAM",
    artist: "SYS_ADMIN",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "VOID_PROTOCOL",
    artist: "NULL_PTR",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#ffffff"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="bg-black border-4 border-[#00ffff] p-6 w-full max-w-md mx-auto shadow-[8px_8px_0px_#ff00ff] font-mono relative">
      <div className="absolute top-0 right-0 bg-[#00ffff] text-black px-2 py-1 text-xs font-bold">
        AUDIO_MODULE_v1.0
      </div>
      
      <div className="mt-4 mb-6 border-b-2 border-dashed border-[#ff00ff] pb-4">
        <h3 className="text-lg text-white uppercase mb-1">
          <span className="text-[#00ffff]">&gt;</span> {currentTrack.title}
        </h3>
        <p className="text-[#ff00ff] text-sm uppercase">SRC: {currentTrack.artist}</p>
      </div>

      {/* Glitch Visualizer */}
      <div className="flex items-end space-x-2 h-16 mb-8 border-2 border-white p-2">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="flex-1 bg-[#00ffff] transition-all duration-75"
            style={{ 
              height: isPlaying ? `${Math.max(10, Math.random() * 100)}%` : '10%',
              backgroundColor: Math.random() > 0.8 ? '#ff00ff' : '#00ffff'
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={prevTrack} 
          className="px-4 py-2 bg-black border-2 border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-colors uppercase"
        >
          &lt;&lt; PRV
        </button>
        <button 
          onClick={togglePlay} 
          className={`px-6 py-2 bg-black border-4 ${isPlaying ? 'border-[#00ffff] text-[#00ffff] shadow-[0_0_15px_#00ffff]' : 'border-white text-white'} hover:bg-white hover:text-black transition-colors uppercase text-xl`}
        >
          {isPlaying ? 'HALT' : 'EXEC'}
        </button>
        <button 
          onClick={nextTrack} 
          className="px-4 py-2 bg-black border-2 border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-colors uppercase"
        >
          NXT &gt;&gt;
        </button>
      </div>

      <div className="flex items-center space-x-4 border-t-2 border-dashed border-[#00ffff] pt-4">
        <span className="text-white text-sm">VOL</span>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-2 bg-black border border-[#ff00ff] appearance-none cursor-pointer accent-[#00ffff]"
        />
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
        crossOrigin="anonymous"
      />
    </div>
  );
}
