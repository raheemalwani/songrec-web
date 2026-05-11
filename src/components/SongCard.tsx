import { motion } from 'motion/react';
import { Play, Clock, User, Heart } from 'lucide-react';
import { Song } from '../data';

interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
  isRecent?: boolean;
}

export default function SongCard({ song, onPlay, isRecent }: SongCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className={`group relative glass rounded-2xl overflow-hidden card-hover ${
        isRecent ? 'flex items-center p-3 gap-4 border-l-4 border-l-brand-green-accent' : 'h-full flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden rounded-lg bg-gray-900 ${
        isRecent ? 'w-12 h-12 shrink-0' : 'aspect-square w-full'
      }`}>
        <img 
          src={song.coverUrl} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onPlay(song)}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform"
          >
            <Play className="fill-current w-4 h-4 ml-0.5" />
          </motion.button>
        </div>
      </div>

      <div className={`flex flex-col ${isRecent ? 'flex-1' : 'p-5'}`}>
        <h3 className={`font-display uppercase tracking-tight text-white truncate group-hover:text-brand-green-accent transition-colors ${
          isRecent ? 'text-sm' : 'text-xl'
        }`}>
          {song.title}
        </h3>
        <div className="flex items-center gap-1.5 text-gray-500 text-[10px] font-bold uppercase tracking-wider mt-1">
          <span className="truncate">{song.artist}</span>
          {isRecent && <span className="opacity-50">• Recently Played</span>}
        </div>
        
        {!isRecent && (
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-1.5 text-emerald-500/50 text-[10px] font-black tracking-widest uppercase">
              <Clock className="w-3 h-3" />
              {song.duration}
            </div>
            <button className="text-gray-600 hover:text-red-500 transition-colors">
              <Heart className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
