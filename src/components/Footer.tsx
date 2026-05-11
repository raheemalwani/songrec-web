import { motion } from 'motion/react';
import { Radio } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center border border-brand-green-accent/30">
                <Radio className="text-brand-green-accent w-5 h-5" />
              </div>
              <span className="text-2xl font-display tracking-wider text-white uppercase italic">
                song<span className="text-brand-green-accent">rec</span>
              </span>
            </div>
            <p className="text-emerald-100/40 text-[10px] font-bold uppercase tracking-[0.2em] leading-loose mb-6">
              Elevating your auditory experience through intelligent recommendations 
              and premium design.
            </p>
          </div>

          <div>
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-50">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Home</a></li>
              <li><a href="#categories" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Categories</a></li>
              <li><a href="#popular" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Popular</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Trending</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-50">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">About Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Privacy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Terms</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-brand-green-accent transition-all text-[10px] font-bold uppercase tracking-widest sidebar-item flex items-center gap-2">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Join our community for weekly recs.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none w-full"
              />
              <button className="bg-brand-green-accent text-white px-4 py-2 rounded-xl text-sm font-bold">Go</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-gray-600 text-xs mb-4 md:mb-0">
            © 2026 songrec. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs">Spotify</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs">Apple Music</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
