import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { Leaf } from 'lucide-react';

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export function AuthDialog({ isOpen, onClose, initialMode = 'login' }: AuthDialogProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border border-white/20 backdrop-blur-xl bg-white/10 p-0 overflow-hidden shadow-2xl">
        <div className="relative">
          {/* Glassmorphism background layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-white/5" />
          <div className="absolute inset-0 bg-gradient-to-tr from-green-400/5 via-emerald-300/5 to-teal-200/5" />
          
          {/* Floating decorative elements with glass effect */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 100, opacity: 0, rotate: 0 }}
                animate={{
                  y: [100, -20, 100],
                  opacity: [0, 0.3, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 6 + i * 2,
                  repeat: Infinity,
                  delay: i * 2,
                }}
                className="absolute"
                style={{
                  left: `${20 + i * 30}%`,
                  top: `${10 + (i % 2) * 60}%`,
                }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400/20 to-emerald-300/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                  <Leaf className="h-4 w-4 text-green-500/60" />
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Additional glass texture overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-50" />

          <div className="relative z-10 p-6">
            <DialogHeader className="text-center mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex justify-center mb-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500/80 to-emerald-600/80 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center shadow-lg">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <Leaf className="h-8 w-8 text-white drop-shadow-sm" />
                  </motion.div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <DialogTitle className="text-2xl text-green-700 mb-2 drop-shadow-sm">
                  {mode === 'login' ? 'Selamat Datang Kembali!' : 'Bergabung dengan PlantShop'}
                </DialogTitle>
                <DialogDescription className="text-slate-600 text-sm drop-shadow-sm">
                  {mode === 'login' 
                    ? 'Masuk untuk melanjutkan berbelanja tanaman' 
                    : 'Daftar untuk mendapatkan pengalaman berbelanja yang lebih baik'
                  }
                </DialogDescription>
              </motion.div>
            </DialogHeader>

            {/* Form Container */}
            <div className="min-h-[400px] relative">
              <AnimatePresence mode="wait">
                {mode === 'login' ? (
                  <motion.div
                    key="login"
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <LoginForm onToggleMode={toggleMode} onSuccess={onClose} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="register"
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -300, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <RegisterForm onToggleMode={toggleMode} onSuccess={onClose} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}