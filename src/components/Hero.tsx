import { motion } from 'motion/react';
import { Play, Forward, Music2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden hero-gradient">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 right-0 p-12 opacity-10 font-display text-[20vw] leading-none select-none uppercase pointer-events-none">
          MUSIC
        </div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-green-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-green border border-brand-green-accent/30 text-brand-green-accent text-xs font-bold tracking-widest mb-8 uppercase">
            <Music2 className="w-4 h-4" />
            DISCOVER YOUR SOUND
          </div>
          
          <h1 className="text-7xl md:text-[10rem] font-display uppercase tracking-tight mb-4 leading-[0.85]">
            SONG<span className="text-brand-green-accent">REC</span>
          </h1>
          
          <p className="text-lg md:text-xl text-emerald-100/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            Experience music like never before. Dive into curated collections, 
            trending tracks, and a personalized history of your rhythmic journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-brand-green-accent text-brand-green px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center gap-2 shadow-2xl shadow-brand-green-accent/40 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Explore Categories
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, border: "1px solid rgba(16, 185, 129, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-colors glass cursor-pointer"
            >
              View Trending
              <Forward className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Visual Waveform Mockup */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 flex items-end justify-center gap-1 h-12"
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: [12, 48, 12] }}
              transition={{ 
                duration: 1 + Math.random(), 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1 bg-brand-green-accent/40 rounded-full"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
