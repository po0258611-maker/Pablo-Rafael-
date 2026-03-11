import { Home, PlusSquare, User, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: <Home />, path: '/', label: 'Início' },
    { icon: <Search />, path: '/explore', label: 'Explorar' },
    { icon: <PlusSquare className="text-accent" />, path: '/create', label: 'Criar' },
    { icon: <User />, path: '/profile', label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-bg-dark/80 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex justify-between items-center z-40">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-white/40'
            }`}
          >
            <div className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform`}>
              {item.icon}
            </div>
            <span className="text-[10px] font-medium uppercase tracking-widest">
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
