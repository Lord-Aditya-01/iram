import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [humActive, setHumActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (humActive && isLoading) {
      if (audioRef.current) {
        audioRef.current.volume = 0.12;
        audioRef.current.loop = true;
        audioRef.current.play().catch(() => {});
      }
    } else if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [humActive, isLoading]);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          {/* Ambient hum sound, add as a hidden audio element*/}
          <audio ref={audioRef} src="/ambient-hum.mp3" style={{ display: 'none' }} aria-label="Ambient hum sound" />

          {/* Hum toggle button */}
          <button
            onClick={() => setHumActive((v) => !v)}
            className={`fixed bottom-10 right-10 z-[101] flex items-center gap-2 bg-background/70 rounded-full px-6 py-3 border border-accent/20 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent font-medium text-accent transition-all hover:bg-accent/10 ${humActive ? 'ring-2 ring-accent' : ''}`}
            aria-label={humActive ? 'Stop ambient hum sound' : 'Play ambient hum sound'}
            tabIndex={0}
          >
            <span className="w-3 h-3 rounded-full mr-2" style={{background: humActive ? 'gold' : '#ccc', boxShadow: humActive ? '0 0 8px gold' : 'none'}}></span>
            {humActive ? 'Ambient Hum On' : 'Ambient Hum'}
          </button>
          {/* Animated golden thread forming "Iram" */}
          <div className="relative">
            {/* Center glow */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
            >
              <div className="w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
            </motion.div>

            {/* Text "Iram" */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-10"
            >
              <h1 className="font-display text-7xl md:text-9xl text-gradient-gold font-bold tracking-tight">
                Ira
              </h1>
            </motion.div>

            {/* Animated golden threads */}
            <svg
              className="absolute inset-0 w-full h-full -z-10"
              viewBox="0 0 200 200"
            >
              {[...Array(8)].map((_, i) => (
                <motion.line
                  key={i}
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos((i * Math.PI) / 4) * 80}
                  y2={100 + Math.sin((i * Math.PI) / 4) * 80}
                  stroke="hsl(45 100% 60%)"
                  strokeWidth="1"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: [0, 1, 0],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                />
              ))}
            </svg>

            {/* Loading text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-center mt-8 text-neutral-light text-sm tracking-widest font-medium"
            >
              AWAKENING
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
