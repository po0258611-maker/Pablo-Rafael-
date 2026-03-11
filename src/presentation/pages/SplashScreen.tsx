import { motion } from 'framer-motion';
import { Scissors, Play } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-bg-dark flex flex-col items-center justify-center z-[1000]">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Ícone SuperClipe Profissional */}
        <div className="w-40 h-40 bg-primary rounded-[40px] flex items-center justify-center shadow-[0_0_80px_rgba(107,70,193,0.5)] relative overflow-hidden">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Play className="text-accent w-20 h-20 fill-accent" />
          </motion.div>
          
          <motion.div
            initial={{ x: -40, y: 40, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-4 right-4"
          >
            <Scissors className="text-white w-10 h-10 rotate-90 drop-shadow-lg" />
          </motion.div>

          {/* Efeito de brilho passando */}
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-12 text-center"
      >
        <h1 className="text-5xl font-black tracking-tighter font-display">
          Super<span className="text-accent">Clipe</span>
        </h1>
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="h-[1px] w-8 bg-white/20" />
          <p className="text-white/40 text-xs font-bold uppercase tracking-[0.3em]">
            IA Video Engine
          </p>
          <div className="h-[1px] w-8 bg-white/20" />
        </div>
      </motion.div>

      {/* Loading Indicator */}
      <div className="absolute bottom-24 flex flex-col items-center gap-4">
        <div className="w-48 h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
        <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest animate-pulse">
          Iniciando Motores de IA...
        </p>
      </div>
    </div>
  );
}
