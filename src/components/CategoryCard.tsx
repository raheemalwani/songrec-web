import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Category } from '../data';

interface CategoryCardProps {
  category: Category;
  onClick: (id: string) => void;
  isSelected?: boolean;
}

export default function CategoryCard({ category, onClick, isSelected }: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(category.id)}
      className={`relative h-64 rounded-3xl overflow-hidden cursor-pointer group card-hover ${
        isSelected ? 'ring-2 ring-brand-green-accent ring-offset-4 ring-offset-black' : ''
      }`}
    >
      <img 
        src={category.imageUrl} 
        alt={category.name} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:bg-brand-green-accent/10 transition-colors" />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="mb-2 w-10 h-10 rounded-xl glass-green flex items-center justify-center text-white shadow-lg shadow-black/20">
          <category.icon className="w-5 h-5" />
        </div>
        <h3 className="text-3xl font-display uppercase tracking-tight text-white mb-2 leading-none">{category.name}</h3>
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] line-clamp-1 mb-4 opacity-70">
          Explore Genre
        </p>
        
        <div className="mt-2 inline-flex items-center gap-2 text-brand-green-accent font-black text-[10px] uppercase tracking-[0.3em] group-hover:gap-3 transition-all">
          View All Tracks
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
