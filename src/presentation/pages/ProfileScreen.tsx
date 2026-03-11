import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Crown, Bell, Shield, LogOut, ChevronRight, 
  Settings, CreditCard, HelpCircle, Star, Share2,
  X, Check, Monitor, Smartphone, Trash2, Globe
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useSettingsStore } from '../../stores/settingsStore';
import { useHistoryStore } from '../../stores/historyStore';

export default function ProfileScreen() {
  const [activeModal, setActiveModal] = useState<'settings' | 'subscription' | 'notifications' | null>(null);
  const { 
    notificationsEnabled, setNotifications, 
    videoQuality, setVideoQuality,
    autoSaveToGallery, setAutoSave,
    theme, setTheme
  } = useSettingsStore();
  
  const { clearHistory, history } = useHistoryStore();

  const handleClearCache = () => {
    if (confirm("Isso apagará todo o seu histórico de clipes e configurações. Continuar?")) {
      clearHistory();
      localStorage.clear();
      window.location.reload();
    }
  };

  const menuGroups = [
    {
      title: "Conta & Plano",
      items: [
        { 
          icon: <Crown className="text-accent" />, 
          label: "SuperClipe Pro", 
          detail: "Ativo", 
          color: "bg-accent/10",
          action: () => setActiveModal('subscription')
        },
        { 
          icon: <CreditCard className="text-blue-400" />, 
          label: "Assinatura", 
          detail: "Gerenciar", 
          color: "bg-blue-400/10",
          action: () => setActiveModal('subscription')
        },
      ]
    },
    {
      title: "Preferências",
      items: [
        { 
          icon: <Bell className={notificationsEnabled ? "text-purple-400" : "text-white/20"} />, 
          label: "Notificações", 
          detail: notificationsEnabled ? "Ligado" : "Desligado", 
          color: "bg-purple-400/10",
          action: () => setNotifications(!notificationsEnabled)
        },
        { 
          icon: <Settings className="text-white/40" />, 
          label: "Configurações de Vídeo", 
          detail: videoQuality, 
          color: "bg-white/5",
          action: () => setActiveModal('settings')
        },
        { 
          icon: <Trash2 className="text-error/60" />, 
          label: "Limpar Cache", 
          detail: `${history.length} clipes`, 
          color: "bg-error/10",
          action: handleClearCache
        },
      ]
    },
    {
      title: "Suporte",
      items: [
        { icon: <HelpCircle className="text-white/40" />, label: "Central de Ajuda", detail: "", color: "bg-white/5", action: () => {} },
        { icon: <Star className="text-accent" />, label: "Avaliar App", detail: "", color: "bg-accent/5", action: () => {} },
        { icon: <Share2 className="text-white/40" />, label: "Indicar Amigo", detail: "", color: "bg-white/5", action: () => {} },
      ]
    }
  ];

  return (
    <div className="pb-32 pt-12 px-6 min-h-screen bg-bg-dark">
      {/* Header Perfil */}
      <div className="flex flex-col items-center mb-12">
        <div className="relative mb-6">
          <div className="w-32 h-32 bg-gradient-to-br from-primary to-purple-900 rounded-[48px] flex items-center justify-center text-4xl font-black shadow-2xl border-4 border-card-dark">
            JD
          </div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-2xl flex items-center justify-center shadow-xl border-4 border-card-dark"
          >
            <Crown className="w-5 h-5 text-primary fill-primary" />
          </motion.div>
        </div>
        <h2 className="text-3xl font-black font-display mb-1">João Designer</h2>
        <p className="text-white/30 text-xs font-bold uppercase tracking-[0.2em]">Criador Pro • ID #8829</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[
          { label: "Clipes", value: "42" },
          { label: "Views", value: "128k" },
          { label: "Likes", value: "12k" },
        ].map((stat, i) => (
          <div key={i} className="bg-card-dark p-5 rounded-[28px] text-center border border-white/5">
            <p className="text-2xl font-black font-display mb-1">{stat.value}</p>
            <p className="text-[9px] text-white/30 uppercase font-black tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Menu Groups */}
      <div className="space-y-10">
        {menuGroups.map((group, idx) => (
          <div key={idx}>
            <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-4 ml-4">
              {group.title}
            </h3>
            <div className="bg-card-dark rounded-[40px] border border-white/5 overflow-hidden">
              {group.items.map((item, i) => (
                <button 
                  key={i}
                  onClick={item.action}
                  className={`w-full p-6 flex items-center justify-between active:bg-white/5 transition-all ${
                    i !== group.items.length - 1 ? "border-b border-white/5" : ""
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center`}>
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <span className="font-black text-base block">{item.label}</span>
                      {item.detail && <span className="text-[10px] text-white/30 font-bold uppercase">{item.detail}</span>}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/10" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <button className="w-full p-6 bg-error/5 rounded-[40px] border border-error/10 flex items-center justify-center gap-3 text-error font-black text-lg active:scale-95 transition-all mb-10">
          <LogOut className="w-6 h-6" />
          Sair da Conta
        </button>
      </div>

      <BottomNav />

      {/* Modais de Configuração */}
      <AnimatePresence>
        {activeModal === 'settings' && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-bg-dark flex flex-col"
          >
            <div className="p-8 flex justify-between items-center border-b border-white/5">
              <div>
                <h2 className="text-2xl font-black font-display">Ajustes de Vídeo</h2>
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Qualidade e Exportação</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-4 bg-white/5 rounded-3xl">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-10">
              {/* Qualidade de Vídeo */}
              <div>
                <h3 className="text-xs font-black text-white/20 uppercase tracking-widest mb-6">Resolução de Exportação</h3>
                <div className="grid grid-cols-3 gap-4">
                  {(['720p', '1080p', '4k'] as const).map((q) => (
                    <button
                      key={q}
                      onClick={() => setVideoQuality(q)}
                      className={`py-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${
                        videoQuality === q 
                        ? "border-primary bg-primary/10 text-white" 
                        : "border-white/5 bg-card-dark text-white/30"
                      }`}
                    >
                      <Monitor className="w-6 h-6" />
                      <span className="font-black text-sm">{q}</span>
                      {videoQuality === q && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Salvar Automático */}
              <div className="bg-card-dark p-8 rounded-[40px] border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-success/10 rounded-2xl flex items-center justify-center">
                    <Smartphone className="text-success w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg">Auto-Salvar</h4>
                    <p className="text-xs text-white/30">Salvar na galeria após exportar</p>
                  </div>
                </div>
                <button 
                  onClick={() => setAutoSave(!autoSaveToGallery)}
                  className={`w-16 h-8 rounded-full transition-all relative ${autoSaveToGallery ? "bg-primary" : "bg-white/10"}`}
                >
                  <motion.div 
                    animate={{ x: autoSaveToGallery ? 32 : 4 }}
                    className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                  />
                </button>
              </div>

              {/* Tema */}
              <div>
                <h3 className="text-xs font-black text-white/20 uppercase tracking-widest mb-6">Tema do Aplicativo</h3>
                <div className="flex bg-card-dark p-2 rounded-3xl border border-white/5">
                  {(['light', 'dark', 'system'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        theme === t ? "bg-primary text-white shadow-xl" : "text-white/30"
                      }`}
                    >
                      {t === 'light' ? 'Claro' : t === 'dark' ? 'Escuro' : 'Sistema'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-auto p-10">
              <button 
                onClick={() => setActiveModal(null)}
                className="w-full py-6 bg-primary rounded-[32px] font-black text-xl shadow-2xl shadow-primary/30"
              >
                Salvar Alterações
              </button>
            </div>
          </motion.div>
        )}

        {activeModal === 'subscription' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="bg-card-dark w-full max-w-md rounded-[48px] border border-white/10 p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -mr-10 -mt-10" />
              
              <button onClick={() => setActiveModal(null)} className="absolute top-6 right-6 p-2 bg-white/5 rounded-full">
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-accent/20 rounded-[28px] flex items-center justify-center mb-8 shadow-2xl shadow-accent/20">
                  <Crown className="w-10 h-10 text-accent fill-accent" />
                </div>
                <h2 className="text-3xl font-black font-display mb-4">SuperClipe Pro</h2>
                <p className="text-white/50 text-sm leading-relaxed mb-10">
                  Você já é um membro Pro! Aproveite exportações em 4K, sem marca d'água e IA de alta prioridade.
                </p>

                <div className="w-full space-y-4 mb-10">
                  {[
                    "Exportação em 4K Ilimitada",
                    "Sem Marca d'Água",
                    "IA de Alta Prioridade",
                    "Suporte VIP 24/7"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-left">
                      <div className="w-6 h-6 bg-success/20 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-sm font-bold text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setActiveModal(null)}
                  className="w-full py-5 bg-accent text-primary rounded-[24px] font-black text-lg shadow-xl shadow-accent/20"
                >
                  Continuar Criando
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
