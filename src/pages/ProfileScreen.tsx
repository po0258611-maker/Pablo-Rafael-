import { motion } from 'framer-motion';
import { User, Crown, Bell, Shield, LogOut, ChevronRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen() {
  const menuItems = [
    { icon: <Bell className="text-blue-400" />, label: "Notificações" },
    { icon: <Shield className="text-green-400" />, label: "Privacidade" },
    { icon: <Crown className="text-accent" />, label: "SuperClipe Pro" },
    { icon: <LogOut className="text-red-400" />, label: "Sair" },
  ];

  return (
    <div className="pb-24 pt-8 px-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-8">Perfil</h1>

      {/* User Card */}
      <div className="bg-card-dark p-6 rounded-3xl border border-white/5 mb-8 flex items-center gap-4">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold">
          JD
        </div>
        <div>
          <h2 className="font-bold text-lg">João Designer</h2>
          <p className="text-white/40 text-sm">Membro desde Março 2024</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card-dark p-4 rounded-2xl text-center border border-white/5">
          <p className="text-2xl font-bold">12</p>
          <p className="text-[10px] text-white/40 uppercase font-bold">Clipes</p>
        </div>
        <div className="bg-card-dark p-4 rounded-2xl text-center border border-white/5">
          <p className="text-2xl font-bold">4.2k</p>
          <p className="text-[10px] text-white/40 uppercase font-bold">Views</p>
        </div>
        <div className="bg-card-dark p-4 rounded-2xl text-center border border-white/5">
          <p className="text-2xl font-bold">Pro</p>
          <p className="text-[10px] text-white/40 uppercase font-bold">Plano</p>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-card-dark rounded-3xl border border-white/5 overflow-hidden">
        {menuItems.map((item, i) => (
          <button 
            key={i}
            className={`w-full p-5 flex items-center justify-between active:bg-white/5 transition-colors ${
              i !== menuItems.length - 1 ? "border-b border-white/5" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-white/20" />
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
