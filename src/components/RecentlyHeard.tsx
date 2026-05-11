import { motion, AnimatePresence } from 'motion/react';
import { Headphones, History, Trash2, Layers } from 'lucide-react';
import { Song } from '../data';
import SongCard from './SongCard';

interface RecentlyHeardProps {
  songs: Song[];
  onPlay: (song: Song) => void;
  onClear: () => void;
}

export default function RecentlyHeard({ songs, onPlay, onClear }: RecentlyHeardProps) {
  return (
    <section className="py-12 bg-gradient-to-b from-transparent to-brand-green/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl glass-green flex items-center justify-center">
              <History className="text-brand-green-accent w-6 h-6" />
            </div>
            <div>
              <h2 className="text-4xl font-display uppercase tracking-tight leading-none">Recently Heard</h2>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 mt-2">
                <Layers className="w-3 h-3 text-brand-green-accent" />
                History Size: <span className="text-brand-green-accent font-black">{songs.length} Tracks</span>
              </p>
            </div>
          </div>
          
          {songs.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClear}
              className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-wider"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </motion.button>
          )}
        </div>

        {songs.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center border-dashed border-2 border-white/5">
            <Headphones className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-500 mb-2">No listening history yet</h3>
            <p className="text-gray-600">Start exploring songs to see them here!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {songs.slice(0, 6).map((song, index) => (
                <motion.div
                  key={`${song.id}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <SongCard song={song} onPlay={onPlay} isRecent />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
