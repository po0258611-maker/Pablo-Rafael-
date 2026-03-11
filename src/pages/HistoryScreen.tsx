import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, History, Trash2, Play, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useHistoryStore, ClipHistoryItem } from '../stores/historyStore';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function HistoryScreen() {
  const navigate = useNavigate();
  const { history, clearHistory } = useHistoryStore();
  const [selectedClip, setSelectedClip] = useState<ClipHistoryItem | null>(null);

  return (
    <div className="min-h-screen bg-bg-dark pb-10">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-white/5 sticky top-0 bg-bg-dark/80 backdrop-blur-xl z-50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-card-dark rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Histórico</h1>
        </div>
        {history.length > 0 && (
          <button 
            onClick={() => {
              if (confirm("Deseja limpar todo o histórico?")) clearHistory();
            }}
            className="p-2 text-red-400"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 space-y-4">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <History className="w-16 h-16 mb-4" />
            <p>Nenhum clipe criado ainda.</p>
          </div>
        ) : (
          history.map((clip, i) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedClip(clip)}
              className="bg-card-dark p-3 rounded-2xl border border-white/5 flex gap-4 items-center active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="w-20 h-24 bg-black rounded-xl overflow-hidden relative flex-shrink-0">
                <img 
                  src={clip.thumbnailUrl} 
                  alt={clip.title} 
                  className="w-full h-full object-cover opacity-70"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white/50 fill-white/20" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm truncate mb-1">{clip.title}</h3>
                <p className="text-[10px] text-white/40 uppercase font-bold mb-2">
                  {format(new Date(clip.date), "dd 'de' MMMM", { locale: ptBR })}
                </p>
                <div className="flex gap-1">
                  <span className="text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-bold uppercase">
                    {clip.hookStart}-{clip.hookEnd}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex flex-col"
          >
            <div className="p-6 flex justify-between items-center">
              <div className="flex-1 min-w-0 pr-4">
                <h2 className="font-bold truncate">{selectedClip.title}</h2>
                <p className="text-xs text-white/40 uppercase font-bold">
                  {format(new Date(selectedClip.date), "dd 'de' MMMM", { locale: ptBR })}
                </p>
              </div>
              <button 
                onClick={() => setSelectedClip(null)}
                className="p-2 bg-white/10 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center p-4">
              <div className="w-full max-w-md aspect-[9/16] bg-card-dark rounded-3xl overflow-hidden shadow-2xl border border-white/5">
                <video 
                  src={selectedClip.videoUrl} 
                  className="w-full h-full object-cover"
                  autoPlay
                  controls
                  playsInline
                />
              </div>
            </div>

            <div className="p-8 text-center">
              <p className="text-accent font-mono text-sm mb-4">
                {selectedClip.hashtags.join(' ')}
              </p>
              <button 
                onClick={() => setSelectedClip(null)}
                className="w-full py-4 bg-primary rounded-2xl font-bold"
              >
                Fechar Player
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
