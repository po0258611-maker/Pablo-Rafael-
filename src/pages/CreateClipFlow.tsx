import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, ArrowLeft, Wand2, CheckCircle2, Video, Scissors, Sparkles, Copy, Share2, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { analyzeVideoContent, ClipAnalysis } from '../services/geminiService';
import { useHistoryStore } from '../stores/historyStore';

const steps = ["Upload", "Análise IA", "Resultado"];

export default function CreateClipFlow() {
  const [step, setStep] = useState(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ClipAnalysis | null>(null);
  const navigate = useNavigate();
  const addClip = useHistoryStore(state => state.addClip);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setVideoFile(file);
      setStep(1);
      startAIAnalysis(file.name);
    }
  };

  const startAIAnalysis = async (fileName: string) => {
    setIsAnalyzing(true);
    const result = await analyzeVideoContent(fileName);
    setAnalysis(result);
    setIsAnalyzing(false);
    setStep(2);
    
    // Salvar automaticamente no histórico ao concluir a análise
    addClip({
      title: result.titles[0],
      thumbnailUrl: `https://picsum.photos/seed/${Math.random()}/200/350`,
      videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
      hookStart: result.hookStart,
      hookEnd: result.hookEnd,
      hashtags: result.hashtags.tiktok
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copiado para a área de transferência!");
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-white/5">
        <button onClick={() => navigate(-1)} className="p-2 bg-card-dark rounded-xl">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i <= step ? "w-6 bg-primary" : "w-2 bg-white/10"
              }`}
            />
          ))}
        </div>
        <div className="w-9" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 border-2 border-dashed border-primary/30">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Importe seu Vídeo</h2>
              <p className="text-white/50 mb-8 max-w-xs">Suportamos MP4, MOV e vídeos de até 60 minutos.</p>
              
              <label className="w-full py-4 bg-primary rounded-2xl font-bold text-lg cursor-pointer active:scale-95 transition-transform flex items-center justify-center gap-2">
                <Video className="w-5 h-5" />
                Escolher da Galeria
                <input type="file" accept="video/*" className="hidden" onChange={handleFileUpload} />
              </label>
              
              <p className="mt-6 text-xs text-white/30 uppercase tracking-widest">Ou arraste e solte aqui</p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-32 h-32 mb-8">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Wand2 className="w-12 h-12 text-primary animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">Analisando Conteúdo...</h2>
              <p className="text-white/50 mb-8 max-w-xs">Nossa IA está detectando os melhores ganchos e momentos de alto engajamento.</p>
              
              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Transcrevendo áudio...
                </div>
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Detectando emoções...
                </div>
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity }} className="w-4 h-4 rounded-full bg-primary" />
                  Gerando clipe viral...
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && analysis && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col pb-10"
            >
              <div className="aspect-[9/16] bg-black rounded-3xl mb-6 overflow-hidden relative border border-white/10 shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                  <Video className="w-12 h-12 text-primary/20" />
                  <p className="absolute bottom-10 text-[10px] text-white/40 uppercase font-bold tracking-widest">Preview do Clipe Viral</p>
                </div>
                <div className="absolute top-4 left-4 bg-accent text-primary text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-tighter">
                  Gancho: {analysis.hookStart} - {analysis.hookEnd}
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-card-dark p-4 rounded-2xl border border-white/5 relative group">
                  <h4 className="text-xs font-bold text-white/40 uppercase mb-1">Título Sugerido</h4>
                  <p className="font-bold pr-10">{analysis.titles[0]}</p>
                  <button 
                    onClick={() => copyToClipboard(analysis.titles[0])}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="bg-card-dark p-4 rounded-2xl border border-white/5 relative group">
                  <h4 className="text-xs font-bold text-white/40 uppercase mb-1">Hashtags (TikTok)</h4>
                  <p className="text-accent font-mono text-sm pr-10">{analysis.hashtags.tiktok.join(' ')}</p>
                  <button 
                    onClick={() => copyToClipboard(analysis.hashtags.tiktok.join(' '))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
                  <h4 className="text-xs font-bold text-primary uppercase mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Por que este clipe?
                  </h4>
                  <p className="text-xs text-white/70 italic leading-relaxed">{analysis.reasoning}</p>
                </div>

                {/* Thumbnails Section */}
                <div className="pt-4">
                  <h4 className="text-xs font-bold text-white/40 uppercase mb-3 flex items-center gap-2">
                    <ImageIcon className="w-3 h-3" /> Sugestões de Capas (IA)
                  </h4>
                  <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="min-w-[120px] aspect-[9/16] bg-card-dark rounded-xl border border-white/10 overflow-hidden relative group">
                        <img 
                          src={`https://picsum.photos/seed/superclipe${i}/200/350`} 
                          alt="Thumbnail" 
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-2 bg-gradient-to-t from-black/80 to-transparent">
                          <p className="text-[8px] font-black text-accent leading-tight uppercase">
                            {analysis.titles[i-1] || "Gancho Viral"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-95 transition-transform">
                    <Share2 className="w-5 h-5" />
                    Postar Agora
                  </button>
                  <button className="p-4 bg-card-dark rounded-2xl border border-white/10 active:scale-95 transition-transform">
                    <Scissors className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
