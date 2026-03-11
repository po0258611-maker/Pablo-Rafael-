import React from 'react';
import { Home, PlusSquare, User, Search, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: <Home className="w-6 h-6" />, path: '/', label: 'Início' },
    { icon: <Search className="w-6 h-6" />, path: '/explore', label: 'Explorar' },
    { icon: <PlusSquare className="w-7 h-7 text-accent" />, path: '/create', label: 'Criar', special: true },
    { icon: <Sparkles className="w-6 h-6" />, path: '/history', label: 'Cortes' },
    { icon: <User className="w-6 h-6" />, path: '/profile', label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-bg-dark/80 backdrop-blur-2xl border-t border-white/5 px-6 pt-4 pb-8 flex justify-between items-center z-[90]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1.5 transition-all relative ${
              isActive ? 'text-primary' : 'text-white/30'
            } ${item.special ? 'scale-110 -translate-y-1' : ''}`}
          >
            <div className={`transition-all duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}>
              {item.icon}
            </div>
            <span className={`text-[8px] font-black uppercase tracking-widest transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
              {item.label}
            </span>
            
            {isActive && !item.special && (
              <div className="absolute -bottom-2 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(107,70,193,1)]" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
