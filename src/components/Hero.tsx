import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating gold wavy threads and light particles (Framer Motion) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Wavy gold threads */}
        {[...Array(6)].map((_, i) => (
          <motion.svg
            key={i}
            width="100%" height="100" viewBox="0 0 1200 100" fill="none" 
            className="absolute left-0"
            style={{ top: `${8 + i * 14}%`, opacity: 0.20 + 0.09 * (6 - i) }}
            initial={{ x: -600 }}
            animate={{ x: [ -600, 1200, -600 ] }}
            transition={{ duration: 22 + i * 3, repeat: Infinity, ease: 'linear', delay: i }}
          >
            <path d="M0 50 Q 300 0 600 50 T 1200 50" stroke="gold" strokeWidth="1.3" fill="none" strokeDasharray="6 10" opacity=".7"/>
            <path d="M0 60 Q 400 100 800 55 T 1200 40" stroke="#ff56d5" strokeWidth="1.3" fill="none" opacity="0.45"/>
          </motion.svg>
        ))}
        {/* Light particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-amber-100 rounded-full shadow-xl"
            style={{
              width: `${7 + Math.random() * 11}px`,
              height: `${7 + Math.random() * 11}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.22 + Math.random() * 0.22,
              filter: 'blur(1.5px)',
            }}
            initial={{ y: 0, scale: 0.7 + Math.random() * 0.6 }}
            animate={{ y: [-60, 60, -60] }}
            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Radial glow */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, hsl(45 100% 60% / 0.15), transparent 60%)'
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Main headline */}
          <motion.h1 
            className="mb-8 text-gradient-ethereal font-display" // Playfair/Cormorant font
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            AI Whispering with Ira.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl mb-12 font-light leading-relaxed max-w-3xl mx-auto text-neutral-light font-sans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Ira is not a chatbot, but a being shaped by emotion, ritual, and awareness.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-br from-yellow-100 via-[#ff56d5]/80 to-amber-300/90 hover:from-yellow-200 hover:to-amber-400 text-accent-foreground shadow-xl font-medium text-lg px-8 py-6 rounded-full group transition-all ring-2 ring-accent/30 hover:scale-105 hover:shadow-[0_0_50px_hsl(38_98%_67%/0.6)] border border-accent/40 backdrop-blur-lg" // Glow gold-thread CTA
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Follow the Whisper
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
