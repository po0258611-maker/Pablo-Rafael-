import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target, Rocket, ArrowRight, Sparkles } from 'lucide-react';

const steps = [
  {
    title: "Importe e Viralize",
    description: "Traga vídeos longos e deixe nossa IA encontrar os momentos de maior retenção automaticamente.",
    icon: <Zap className="w-14 h-14 text-accent" />,
    color: "from-primary to-purple-900",
    tag: "SMART IMPORT"
  },
  {
    title: "O Gancho Perfeito",
    description: "Detectamos o 'hook' ideal nos primeiros segundos para prender a atenção do seu público.",
    icon: <Target className="w-14 h-14 text-accent" />,
    color: "from-purple-600 to-indigo-900",
    tag: "HOOK DETECTION"
  },
  {
    title: "Domine as Redes",
    description: "Gere títulos, hashtags e capas profissionais otimizadas para Reels, TikTok e Shorts.",
    icon: <Rocket className="w-14 h-14 text-accent" />,
    color: "from-indigo-600 to-bg-dark",
    tag: "VIRAL GROWTH"
  }
];

export default function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < steps.length - 1) {
      setCurrent(current + 1);
    } else {
      localStorage.setItem('superclipe_onboarding', 'true');
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-bg-dark flex flex-col overflow-hidden">
      {/* Background Glow */}
      <div className={`absolute inset-0 bg-gradient-to-b ${steps[current].color} opacity-20 transition-colors duration-1000`} />

      <div className="flex-1 relative flex flex-col items-center justify-center px-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ x: 100, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -100, opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="flex flex-col items-center"
          >
            <div className="mb-6 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
              <span className="text-[10px] font-black tracking-[0.2em] text-accent uppercase">
                {steps[current].tag}
              </span>
            </div>

            <div className="w-32 h-32 rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center mb-12 shadow-2xl">
              {steps[current].icon}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="w-8 h-8 text-accent fill-accent" />
              </motion.div>
            </div>

            <h2 className="text-4xl font-black mb-6 leading-tight font-display">
              {steps[current].title}
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-xs">
              {steps[current].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-10 relative z-10 flex flex-col items-center gap-10">
        {/* Progress Dots */}
        <div className="flex gap-3">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === current ? "w-10 bg-accent" : "w-2 bg-white/10"
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className="w-full py-5 bg-primary hover:bg-primary/90 text-white rounded-[24px] font-black text-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-2xl shadow-primary/40 group"
        >
          {current === steps.length - 1 ? "Começar Agora" : "Próximo Passo"}
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>

        <button 
          onClick={onComplete}
          className="text-white/30 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
        >
          Pular Tutorial
        </button>
      </div>
    </div>
  );
}
