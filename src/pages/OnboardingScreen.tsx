import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target, Rocket, ArrowRight } from 'lucide-react';

const steps = [
  {
    title: "Importe seus Vídeos",
    description: "Traga vídeos de até 60 minutos da sua galeria ou câmera. Nossa IA cuida do resto.",
    icon: <Zap className="w-12 h-12 text-accent" />,
    color: "bg-primary"
  },
  {
    title: "Corte Inteligente",
    description: "Nossa IA detecta automaticamente o 'gancho' perfeito para Reels e TikTok em segundos.",
    icon: <Target className="w-12 h-12 text-accent" />,
    color: "bg-purple-600"
  },
  {
    title: "Viralize Agora",
    description: "Gere títulos, hashtags e capas profissionais otimizadas para cada plataforma.",
    icon: <Rocket className="w-12 h-12 text-accent" />,
    color: "bg-purple-800"
  }
];

export default function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      localStorage.setItem('onboarding_done', 'true');
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-bg-dark flex flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="flex-1 flex flex-col items-center justify-center p-8 text-center"
        >
          <div className={`w-24 h-24 rounded-3xl ${steps[currentStep].color} flex items-center justify-center mb-8 shadow-2xl shadow-primary/20`}>
            {steps[currentStep].icon}
          </div>
          <h2 className="text-3xl font-bold mb-4 tracking-tight">
            {steps[currentStep].title}
          </h2>
          <p className="text-white/60 text-lg leading-relaxed max-w-xs">
            {steps[currentStep].description}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="p-8 flex flex-col items-center gap-8">
        {/* Dots */}
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentStep ? "w-8 bg-accent" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        {/* Button */}
        <button
          onClick={next}
          className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/30"
        >
          {currentStep === steps.length - 1 ? "Começar Agora" : "Próximo"}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
