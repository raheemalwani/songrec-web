import { motion, AnimatePresence } from 'motion/react';
import { Home, ListMusic, TrendingUp, Mail, Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Categories', href: '#categories', icon: ListMusic },
    { name: 'Popular', href: '#popular', icon: TrendingUp },
    { name: 'Contact Us', href: '#contact', icon: Mail },
  ];

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center border border-brand-green-accent/30">
            <Radio className="text-brand-green-accent w-6 h-6" />
          </div>
          <span className="text-3xl font-display tracking-wider text-white uppercase italic">
            song<span className="text-brand-green-accent">rec</span>
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
              }}
              className="text-gray-400 hover:text-brand-green-accent transition-all font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 sidebar-item"
            >
              {link.name}
            </a>
          ))}
          <div className="relative group">
            <input 
              type="text" 
              placeholder="SEARCH..." 
              className="bg-brand-green/20 border border-brand-green-light/30 rounded-full px-4 py-2 pl-10 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-green-accent w-48 transition-all focus:w-64"
            />
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-green-accent opacity-50" />
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white hover:text-brand-green-accent"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    setIsOpen(false);
                  }}
                  className="text-xl font-display uppercase tracking-wider text-white flex items-center gap-4 hover:text-brand-green-accent"
                >
                  <link.icon className="w-6 h-6 text-brand-green-accent" />
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Re-using Radio icon inside Navbar since it was in data.ts icons
import { Radio } from 'lucide-react';
