import React from 'react';
import { motion } from 'framer-motion';
import { Plus, History, TrendingUp, Crown, Settings, Play, Sparkles, Zap, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useHistoryStore } from '../../stores/historyStore';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function HomeScreen() {
  const { history } = useHistoryStore();
  const recentHistory = history.slice(0, 4);

  return (
    <div className="pb-32 pt-12 px-6 min-h-screen bg-bg-dark">
      {/* Header Profissional */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-white/40 text-xs font-black uppercase tracking-[0.2em] mb-1">Seu Estúdio</h2>
          <h1 className="text-3xl font-black font-display">Super<span className="text-accent">Clipe</span></h1>
        </div>
        <Link to="/profile" className="w-12 h-12 bg-card-dark rounded-2xl flex items-center justify-center border border-white/5 shadow-lg active:scale-90 transition-transform">
          <Settings className="w-6 h-6 text-white/60" />
        </Link>
      </div>

      {/* Pro Banner - Persuasivo */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-br from-primary via-purple-700 to-purple-900 p-8 rounded-[32px] mb-10 relative overflow-hidden shadow-2xl shadow-primary/20 group"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Crown className="w-5 h-5 text-accent fill-accent" />
            </div>
            <span className="text-accent font-black text-xs uppercase tracking-[0.2em]">Acesso Ilimitado</span>
          </div>
          <h3 className="text-2xl font-black mb-2 leading-tight">Viralize Sem Limites</h3>
          <p className="text-white/60 text-sm mb-6 max-w-[200px]">Remova marcas d'água e use IA de alta prioridade.</p>
          <button className="px-8 py-3 bg-accent text-primary font-black rounded-xl text-sm shadow-xl shadow-accent/20 active:scale-95 transition-transform">
            Seja Pro Agora
          </button>
        </div>
        
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-10 -mt-10 blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        <Zap className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5 -rotate-12" />
      </motion.div>

      {/* Ações Rápidas */}
      <div className="grid grid-cols-2 gap-5 mb-12">
        <Link to="/create" className="bg-card-dark p-6 rounded-[32px] border border-white/5 flex flex-col gap-6 active:scale-95 transition-all hover:border-primary/30 group">
          <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Plus className="text-primary w-8 h-8" />
          </div>
          <div>
            <h4 className="font-black text-lg">Novo Clipe</h4>
            <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">IA Hook Engine</p>
          </div>
        </Link>
        
        <div className="bg-card-dark p-6 rounded-[32px] border border-white/5 flex flex-col gap-6 opacity-40 grayscale">
          <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center">
            <TrendingUp className="text-accent w-8 h-8" />
          </div>
          <div>
            <h4 className="font-black text-lg">Trends</h4>
            <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">Em Breve</p>
          </div>
        </div>
      </div>

      {/* Seção de Histórico */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h3 className="font-black text-xl font-display flex items-center gap-2">
            <History className="w-6 h-6 text-primary" />
            Recentes
          </h3>
          <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest mt-1">Seus cortes virais</p>
        </div>
        {history.length > 0 && (
          <Link to="/history" className="text-primary text-xs font-black uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
            Ver Tudo <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Lista de Histórico ou Empty State */}
      {history.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-card-dark/30 border-2 border-dashed border-white/5 rounded-[40px] p-16 text-center flex flex-col items-center"
        >
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <Sparkles className="w-10 h-10 text-white/10" />
          </div>
          <p className="text-white/30 text-sm font-medium leading-relaxed max-w-[200px]">
            Nenhum clipe criado ainda. Que tal começar agora?
          </p>
          <Link to="/create" className="mt-8 text-primary font-black text-sm uppercase tracking-widest flex items-center gap-2">
            Criar Primeiro Clipe <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {recentHistory.map((clip, i) => (
            <motion.div 
              key={clip.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card-dark p-4 rounded-[28px] border border-white/5 flex gap-5 items-center active:bg-white/5 transition-colors"
            >
              <div className="w-20 h-24 bg-black rounded-2xl overflow-hidden relative flex-shrink-0 shadow-xl">
                <img 
                  src={clip.thumbnailUrl} 
                  alt={clip.title} 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white/40 fill-white/10" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-black text-base truncate mb-1">{clip.title}</h4>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-md">
                    {clip.hookStart}-{clip.hookEnd}
                  </span>
                  <div className="w-1 h-1 bg-white/10 rounded-full" />
                  <p className="text-[10px] text-white/30 font-bold uppercase">
                    {format(new Date(clip.date), "dd MMM", { locale: ptBR })}
                  </p>
                </div>
                <div className="flex gap-1.5 overflow-hidden">
                  {clip.hashtags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="text-[9px] text-accent/60 font-mono italic truncate">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
