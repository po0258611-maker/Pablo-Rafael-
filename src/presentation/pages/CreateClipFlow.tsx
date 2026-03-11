import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, ArrowLeft, Wand2, CheckCircle2, Video, 
  Scissors, Sparkles, Copy, Share2, Image as ImageIcon,
  Zap, ChevronRight, Play, Download, Layout
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { analyzeViralPotential, ViralAnalysis } from '../../data/services/geminiService';
import { useHistoryStore } from '../../stores/historyStore';

const steps = ["Importar", "Analisar", "Viralizar"];

export default function CreateClipFlow() {
  const [step, setStep] = useState(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ViralAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState<'tiktok' | 'instagram' | 'youtube'>('tiktok');
  
  const navigate = useNavigate();
  const addClip = useHistoryStore(state => state.addClip);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setVideoFile(file);
      setStep(1);
      processVideo(file.name);
    }
  };

  const processVideo = async (fileName: string) => {
    setIsAnalyzing(true);
    const result = await analyzeViralPotential(fileName);
    setAnalysis(result);
    setIsAnalyzing(false);
    setStep(2);
    
    // Persistência automática no histórico
    addClip({
      title: result.titles[0],
      thumbnailUrl: `https://picsum.photos/seed/${Math.random()}/400/700`,
      videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
      hookStart: result.hookStart,
      hookEnd: result.hookEnd,
      hashtags: result.hashtags.tiktok
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Toast ou feedback visual aqui
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col font-sans">
      {/* Custom App Bar */}
      <div className="p-6 flex items-center justify-between border-b border-white/5 bg-bg-dark/80 backdrop-blur-xl sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="p-3 bg-card-dark rounded-2xl border border-white/5 active:scale-90 transition-transform">
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-3">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-700 ${
                i <= step ? "w-8 bg-primary shadow-[0_0_10px_rgba(107,70,193,0.5)]" : "w-2 bg-white/10"
              }`} />
              <span className={`text-[8px] font-black uppercase tracking-widest ${i <= step ? "text-white" : "text-white/20"}`}>
                {s}
              </span>
            </div>
          ))}
        </div>
        
        <div className="w-12" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="relative mb-10">
                <div className="w-32 h-32 bg-primary/10 rounded-[40px] flex items-center justify-center border-2 border-dashed border-primary/30 relative z-10">
                  <Upload className="w-12 h-12 text-primary" />
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-primary rounded-full blur-3xl -z-10"
                />
              </div>

              <h2 className="text-3xl font-black mb-4 font-display">Importar Vídeo</h2>
              <p className="text-white/40 mb-12 max-w-xs leading-relaxed">
                Suportamos vídeos de até 60 minutos. Nossa IA encontrará os melhores momentos para você.
              </p>
              
              <div className="w-full space-y-4">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-5 bg-primary rounded-[24px] font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-primary/30 active:scale-95 transition-all"
                >
                  <Video className="w-6 h-6" />
                  Galeria do Celular
                </button>
                
                <button className="w-full py-5 bg-card-dark border border-white/5 rounded-[24px] font-black text-lg flex items-center justify-center gap-3 active:scale-95 transition-all">
                  <Layout className="w-6 h-6 text-white/40" />
                  Google Drive / Arquivos
                </button>
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef}
                accept="video/*" 
                className="hidden" 
                onChange={handleFileUpload} 
              />
              
              <p className="mt-10 text-[10px] text-white/20 font-black uppercase tracking-[0.3em]">
                Formatos: MP4, MOV, AVI, WMV
              </p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-48 h-48 mb-12">
                <svg className="w-full h-full rotate-[-90deg]">
                  <circle
                    cx="96" cy="96" r="80"
                    fill="none" stroke="currentColor" strokeWidth="8"
                    className="text-white/5"
                  />
                  <motion.circle
                    cx="96" cy="96" r="80"
                    fill="none" stroke="currentColor" strokeWidth="8"
                    strokeDasharray="502"
                    initial={{ strokeDashoffset: 502 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 10, ease: "linear" }}
                    className="text-primary"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Wand2 className="w-16 h-16 text-primary animate-pulse mb-2" />
                  <span className="text-2xl font-black font-display">IA</span>
                </div>
              </div>

              <h2 className="text-3xl font-black mb-4 font-display">Escaneando Vídeo</h2>
              <p className="text-white/40 mb-12 max-w-xs leading-relaxed">
                Analisando áudio, emoções e picos de energia para encontrar o gancho viral.
              </p>
              
              <div className="w-full max-w-xs space-y-4">
                {[
                  { label: "Transcrevendo áudio...", done: true },
                  { label: "Analisando expressões...", done: true },
                  { label: "Detectando ganchos...", done: false },
                  { label: "Gerando thumbnails...", done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-card-dark rounded-2xl border border-white/5">
                    <div className="flex items-center gap-3">
                      {item.done ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      )}
                      <span className={`text-sm font-bold ${item.done ? "text-white" : "text-white/40"}`}>
                        {item.label}
                      </span>
                    </div>
                    {item.done && <Zap className="w-4 h-4 text-accent fill-accent" />}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && analysis && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col pb-10"
            >
              {/* Video Preview Profissional */}
              <div className="aspect-[9/16] bg-black rounded-[40px] mb-8 overflow-hidden relative border border-white/5 shadow-2xl group">
                <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                  <Play className="w-20 h-20 text-primary/20 fill-primary/5" />
                </div>
                
                {/* Overlay IA */}
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                  <div className="bg-accent text-primary text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tighter shadow-lg">
                    GANCHO DETECTADO: {analysis.hookStart} - {analysis.hookEnd}
                  </div>
                  <button className="p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10">
                    <Scissors className="w-5 h-5" />
                  </button>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span className="text-[10px] font-black text-accent uppercase tracking-widest">IA Insight</span>
                    </div>
                    <p className="text-xs text-white/80 leading-relaxed italic">"{analysis.reasoning}"</p>
                  </div>
                </div>
              </div>

              {/* Tabs de Plataforma */}
              <div className="flex bg-card-dark p-1.5 rounded-2xl border border-white/5 mb-6">
                {(['tiktok', 'instagram', 'youtube'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      activeTab === tab ? "bg-primary text-white shadow-lg" : "text-white/30"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Conteúdo Gerado */}
              <div className="space-y-5">
                <div className="bg-card-dark p-6 rounded-[32px] border border-white/5 relative group">
                  <h4 className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-3">Título Sugerido</h4>
                  <p className="font-black text-lg pr-12 leading-tight">{analysis.titles[0]}</p>
                  <button 
                    onClick={() => copyToClipboard(analysis.titles[0])}
                    className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"
                  >
                    <Copy className="w-5 h-5 text-primary" />
                  </button>
                </div>
                
                <div className="bg-card-dark p-6 rounded-[32px] border border-white/5 relative group">
                  <h4 className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-3">Hashtags Virais</h4>
                  <p className="text-accent font-mono text-sm pr-12 leading-relaxed">
                    {analysis.hashtags[activeTab].join(' ')}
                  </p>
                  <button 
                    onClick={() => copyToClipboard(analysis.hashtags[activeTab].join(' '))}
                    className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"
                  >
                    <Copy className="w-5 h-5 text-primary" />
                  </button>
                </div>

                {/* Thumbnails */}
                <div>
                  <h4 className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> Sugestões de Capas
                  </h4>
                  <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {analysis.thumbnailPrompts.map((_, i) => (
                      <div key={i} className="min-w-[140px] aspect-[9/16] bg-card-dark rounded-[24px] border border-white/5 overflow-hidden relative group active:scale-95 transition-transform">
                        <img 
                          src={`https://picsum.photos/seed/thumb${i}${Math.random()}/300/500`} 
                          alt="Thumbnail" 
                          className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 p-3 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-transparent">
                          <p className="text-[8px] font-black text-accent leading-tight uppercase mb-2">
                            {analysis.titles[i] || "Gancho Viral"}
                          </p>
                          <button className="w-full py-2 bg-white/10 backdrop-blur-md rounded-lg text-[8px] font-black uppercase">
                            Editar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ações Finais */}
                <div className="flex gap-4 pt-6">
                  <button className="flex-1 py-5 bg-primary text-white rounded-[24px] font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-primary/40 active:scale-95 transition-all">
                    <Share2 className="w-6 h-6" />
                    Postar Agora
                  </button>
                  <button className="p-5 bg-card-dark rounded-[24px] border border-white/10 active:scale-95 transition-all">
                    <Download className="w-7 h-7 text-white/60" />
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
