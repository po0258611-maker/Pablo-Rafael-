import { motion } from 'framer-motion';
import { Scissors, Play } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-bg-dark flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut"
        }}
        className="relative"
      >
        {/* Ícone SuperClipe */}
        <div className="w-32 h-32 bg-primary rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(107,70,193,0.4)] relative overflow-hidden">
          <Play className="text-accent w-16 h-16 fill-accent" />
          <motion.div
            initial={{ x: -20, y: 20 }}
            animate={{ x: 0, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute bottom-2 right-2"
          >
            <Scissors className="text-white w-8 h-8 rotate-90" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tighter">
          Super<span className="text-accent">Clipe</span>
        </h1>
        <p className="text-white/50 text-sm mt-2 font-medium uppercase tracking-widest">
          Inteligência Artificial Viral
        </p>
      </motion.div>

      {/* Loading Bar */}
      <div className="absolute bottom-20 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full bg-accent"
        />
      </div>
    </div>
  );
}
