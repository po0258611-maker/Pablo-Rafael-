import { motion } from 'framer-motion';
import { Plus, History, TrendingUp, Crown, Settings, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useHistoryStore } from '../stores/historyStore';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function HomeScreen() {
  const { history } = useHistoryStore();
  const recentHistory = history.slice(0, 3);

  return (
    <div className="pb-24 pt-8 px-6 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-white/60 text-sm font-medium uppercase tracking-wider">Bem-vindo de volta</h2>
          <h1 className="text-2xl font-bold">Criador SuperClipe</h1>
        </div>
        <Link to="/profile" className="w-10 h-10 bg-card-dark rounded-full flex items-center justify-center border border-white/10">
          <Settings className="w-5 h-5 text-white/60" />
        </Link>
      </div>

      {/* Pro Banner */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-primary to-purple-800 p-6 rounded-3xl mb-8 relative overflow-hidden shadow-xl shadow-primary/20"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-5 h-5 text-accent fill-accent" />
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Plano Pro</span>
          </div>
          <h3 className="text-xl font-bold mb-1">Cortes Ilimitados</h3>
          <p className="text-white/70 text-sm">Remova marcas d'água e exporte em 4K.</p>
          <button className="mt-4 px-6 py-2 bg-accent text-primary font-bold rounded-xl text-sm">
            Upgrade Agora
          </button>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Link to="/create" className="bg-card-dark p-6 rounded-3xl border border-white/5 flex flex-col gap-4 active:scale-95 transition-transform">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
            <Plus className="text-primary w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold">Novo Clipe</h4>
            <p className="text-white/40 text-xs">IA detecta ganchos</p>
          </div>
        </Link>
        <div className="bg-card-dark p-6 rounded-3xl border border-white/5 flex flex-col gap-4 opacity-50">
          <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center">
            <TrendingUp className="text-accent w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold">Tendências</h4>
            <p className="text-white/40 text-xs">Em breve</p>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="mb-4 flex justify-between items-center">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Seu Histórico
        </h3>
        {history.length > 0 && (
          <Link to="/history" className="text-primary text-sm font-bold">Ver tudo</Link>
        )}
      </div>

      {/* History List or Empty State */}
      {history.length === 0 ? (
        <div className="bg-card-dark/50 border-2 border-dashed border-white/5 rounded-3xl p-12 text-center">
          <p className="text-white/30 text-sm">Você ainda não criou clipes virais.</p>
          <Link to="/create" className="mt-4 inline-block text-primary font-bold text-sm">
            Começar agora →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {recentHistory.map((clip) => (
            <div key={clip.id} className="bg-card-dark p-3 rounded-2xl border border-white/5 flex gap-4 items-center">
              <div className="w-16 h-20 bg-black rounded-xl overflow-hidden relative flex-shrink-0">
                <img 
                  src={clip.thumbnailUrl} 
                  alt={clip.title} 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-4 h-4 text-white/40 fill-white/10" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm truncate">{clip.title}</h4>
                <p className="text-[10px] text-white/40 uppercase font-bold mt-1">
                  {format(new Date(clip.date), "dd 'de' MMMM", { locale: ptBR })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
