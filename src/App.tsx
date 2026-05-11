import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, ListMusic, ChevronRight, Sparkles, Filter } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import SongCard from './components/SongCard';
import RecentlyHeard from './components/RecentlyHeard';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

import { SONGS, CATEGORIES, Song } from './data';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [recentSongs, setRecentSongs] = useState<Song[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('songrec_history');
    if (savedHistory) {
      try {
        setRecentSongs(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to load history', e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('songrec_history', JSON.stringify(recentSongs));
  }, [recentSongs]);

  const handlePlaySong = (song: Song) => {
    setRecentSongs((prev) => {
      // Remove if already exists to move to top
      const filtered = prev.filter((s) => s.id !== song.id);
      return [song, ...filtered].slice(0, 10);
    });
  };

  const clearHistory = () => {
    setRecentSongs([]);
  };

  const trendingSongs = useMemo(() => SONGS.filter(s => s.isTrending), []);
  
  const filteredSongs = useMemo(() => {
    if (selectedCategory === 'all') return SONGS.slice(0, 12);
    return SONGS.filter(s => s.category === selectedCategory);
  }, [selectedCategory]);

  const toggleCategory = (id: string) => {
    setSelectedCategory(id);
    const element = document.getElementById('song-collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Trending Section */}
      <section id="popular" className="py-24 relative overflow-hidden">
        {/* Glow behind section */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green/10 blur-[150px] -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-12">
            <motion.div 
              initial={{ rotate: -10, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              className="w-12 h-12 rounded-2xl glass-green flex items-center justify-center shadow-lg shadow-brand-green-accent/20"
            >
              <TrendingUp className="text-brand-green-accent w-6 h-6" />
            </motion.div>
            <div>
              <h2 className="text-4xl font-display uppercase tracking-tight">Trending Now</h2>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">The most played tracks this week.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingSongs.map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1 }}
              >
                <SongCard song={song} onPlay={handlePlaySong} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section id="categories" className="py-24 relative overflow-hidden bg-gradient-to-b from-brand-green/5 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-green border border-brand-green-accent/20 text-brand-green-accent text-[10px] font-black uppercase tracking-[0.3em] mb-8"
            >
              <Sparkles className="w-3 h-3 animate-pulse" />
              Sonic Explorer
            </motion.div>
            <h2 className="text-6xl font-display uppercase leading-tight mb-6">Choose Your Vibe</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
              Explore meticulously curated collections across {CATEGORIES.length} legendary genres. 
              Find the perfect rhythm for your current mood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category, i) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                <CategoryCard 
                  category={category} 
                  onClick={toggleCategory}
                  isSelected={selectedCategory === category.id}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Song Collection View */}
      <section id="song-collection" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Filter className="w-5 h-5 text-brand-green-accent" />
                <h3 className="text-[10px] font-black text-brand-green-accent uppercase tracking-[0.3em]">
                  Browsing Collection
                </h3>
              </div>
              <h2 className="text-6xl font-display uppercase leading-none">
                {selectedCategory === 'all' 
                  ? 'Featured Tracks' 
                  : CATEGORIES.find(c => c.id === selectedCategory)?.name
                }
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedCategory('all')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  selectedCategory === 'all' 
                    ? 'bg-brand-green-accent text-brand-green shadow-xl shadow-brand-green-accent/20' 
                    : 'glass text-gray-500 hover:text-white'
                }`}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    selectedCategory === cat.id 
                      ? 'bg-brand-green-accent text-brand-green shadow-xl shadow-brand-green-accent/20' 
                      : 'glass text-gray-500 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredSongs.map(song => (
                <motion.div
                  key={song.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <SongCard song={song} onPlay={handlePlaySong} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <RecentlyHeard 
        songs={recentSongs} 
        onPlay={handlePlaySong} 
        onClear={clearHistory}
      />

      <Contact />
      <Footer />
      <WhatsAppButton />

      {/* Mini Player Footer - Bold Theme Accent */}
      {recentSongs.length > 0 && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 h-24 glass-green border-t border-brand-green-accent/20 px-8 flex items-center justify-between backdrop-blur-2xl"
        >
          <div className="flex items-center gap-4 w-72">
            <div className="w-14 h-14 bg-brand-green-light rounded-xl overflow-hidden">
              <img src={recentSongs[0].coverUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-display uppercase tracking-wider text-white truncate">{recentSongs[0].title}</p>
              <p className="text-[10px] font-bold text-brand-green-accent uppercase tracking-widest truncate">{recentSongs[0].artist}</p>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-center gap-2 flex-1 max-w-xl">
            <div className="flex items-center gap-8">
              <span className="text-gray-500 hover:text-white transition-colors cursor-pointer text-xl">⏮</span>
              <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-2xl cursor-pointer hover:scale-105 transition-transform">▶</div>
              <span className="text-gray-500 hover:text-white transition-colors cursor-pointer text-xl">⏭</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full relative">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-brand-green-accent rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            </div>
          </div>

          <div className="w-72 flex justify-end gap-6 text-gray-500 text-[10px] font-black uppercase tracking-widest">
            <span className="hover:text-white cursor-pointer">🔊 85%</span>
            <span className="hover:text-white cursor-pointer hidden lg:block">📋 Playlist</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
