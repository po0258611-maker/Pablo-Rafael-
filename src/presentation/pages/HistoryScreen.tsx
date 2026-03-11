import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, History, Trash2, Play, X, Calendar, Clock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useHistoryStore, ClipHistoryItem } from '../../stores/historyStore';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function HistoryScreen() {
  const navigate = useNavigate();
  const { history, clearHistory } = useHistoryStore();
  const [selectedClip, setSelectedClip] = useState<ClipHistoryItem | null>(null);

  return (
    <div className="min-h-screen bg-bg-dark pb-32">
      {/* Header Profissional */}
      <div className="p-6 flex items-center justify-between border-b border-white/5 bg-bg-dark/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-3 bg-card-dark rounded-2xl border border-white/5 active:scale-90 transition-transform">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-black font-display">Histórico</h1>
            <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Seu acervo viral</p>
          </div>
        </div>
        {history.length > 0 && (
          <button 
            onClick={() => {
              if (confirm("Deseja limpar todo o histórico?")) clearHistory();
            }}
            className="p-3 text-error/60 hover:text-error transition-colors"
          >
            <Trash2 className="w-6 h-6" />
          </button>
        )}
      </div>

      <div className="p-6 space-y-5">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center opacity-20">
            <History className="w-20 h-20 mb-6" />
            <p className="font-bold uppercase tracking-widest text-xs">Nenhum clipe criado ainda</p>
          </div>
        ) : (
          history.map((clip, i) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedClip(clip)}
              className="bg-card-dark p-4 rounded-[32px] border border-white/5 flex gap-5 items-center active:scale-[0.98] transition-all cursor-pointer hover:border-primary/20"
            >
              <div className="w-24 h-28 bg-black rounded-[24px] overflow-hidden relative flex-shrink-0 shadow-2xl">
                <img 
                  src={clip.thumbnailUrl} 
                  alt={clip.title} 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-lg truncate mb-2 leading-tight">{clip.title}</h3>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-white/40 uppercase">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(clip.date), "dd MMM", { locale: ptBR })}
                  </div>
                  <div className="w-1 h-1 bg-white/10 rounded-full self-center" />
                  <div className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase">
                    <Clock className="w-3 h-3" />
                    {clip.hookStart}-{clip.hookEnd}
                  </div>
                </div>

                <div className="flex gap-1.5 overflow-hidden">
                  {clip.hashtags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="text-[10px] text-accent/50 font-mono italic truncate">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Player Modal Profissional */}
      <AnimatePresence>
        {selectedClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/98 z-[100] flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-8 flex justify-between items-center">
              <div className="flex-1 min-w-0 pr-6">
                <h2 className="text-2xl font-black font-display truncate leading-tight">{selectedClip.title}</h2>
                <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mt-1">
                  Gerado em {format(new Date(selectedClip.date), "dd 'de' MMMM", { locale: ptBR })}
                </p>
              </div>
              <button 
                onClick={() => setSelectedClip(null)}
                className="p-4 bg-white/5 rounded-3xl border border-white/10 active:scale-90 transition-transform"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Container */}
            <div className="flex-1 flex items-center justify-center px-6">
              <div className="w-full max-w-md aspect-[9/16] bg-card-dark rounded-[48px] overflow-hidden shadow-[0_0_100px_rgba(107,70,193,0.3)] border border-white/10 relative">
                <video 
                  src={selectedClip.videoUrl} 
                  className="w-full h-full object-cover"
                  autoPlay
                  controls
                  playsInline
                />
                
                {/* IA Badge */}
                <div className="absolute top-6 left-6 bg-primary/20 backdrop-blur-md border border-primary/30 px-4 py-2 rounded-2xl flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">IA Enhanced</span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-10 text-center">
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {selectedClip.hashtags.map((tag, idx) => (
                  <span key={idx} className="text-xs text-accent font-mono italic">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedClip(null)}
                  className="flex-1 py-5 bg-white/5 border border-white/10 rounded-[28px] font-black text-lg active:scale-95 transition-all"
                >
                  Fechar
                </button>
                <button className="flex-1 py-5 bg-primary rounded-[28px] font-black text-lg shadow-2xl shadow-primary/30 active:scale-95 transition-all">
                  Compartilhar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
