import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, ShieldAlert, Cpu, Lock, Unlock, Zap, Skull } from 'lucide-react';
import { cn } from '../lib/utils';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const [stage, setStage] = useState<'idle' | 'scanning' | 'decrypting' | 'access'>('idle');
  const [passcode, setPasscode] = useState('');
  const [isError, setIsError] = useState(false);
  const [biometricProgress, setBiometricProgress] = useState(0);
  const [handshakeLog, setHandshakeLog] = useState<string[]>([]);

  const handleLogin = () => {
    if (passcode === 'flexspy254') {
      setIsError(false);
      startSequence();
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 2000);
    }
  };

  const startSequence = () => {
    setStage('scanning');
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setBiometricProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStage('decrypting');
      }
    }, 30);
  };

  useEffect(() => {
    if (stage === 'decrypting') {
      const logs = [
        "INITIALIZING ENCRYPT_BYPASS...",
        "VECTOR_ID: 0x882A-FF01",
        "FETCHING RSA_KEYS...",
        "HANDSHAKE: REJECTED (RETRYING...)",
        "HANDSHAKE: SUCCESS",
        "INJECTING SESSION_TOKEN...",
        "ACCESSING CORE_MEM...",
        "BYPASSING KERNEL_GATE..."
      ];
      let i = 0;
      const interval = setInterval(() => {
        if (i < logs.length) {
          setHandshakeLog(prev => [...prev, logs[i]]);
          i++;
        } else {
          clearInterval(interval);
          setStage('access');
          setTimeout(onLogin, 1500);
        }
      }, 400);
      return () => clearInterval(interval);
    }
  }, [stage, onLogin]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center font-mono overflow-hidden">
      <div className="crt-overlay" />
      <div className="scan-line absolute top-0 left-0 w-full opacity-30 z-20 pointer-events-none" />
      
      <div className="max-w-md w-full p-8 relative">
        <AnimatePresence mode="wait">
          {stage === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="relative inline-block group">
                <div className="absolute -inset-4 bg-terminal-green/20 rounded-full blur-xl group-hover:bg-terminal-green/30 transition-all" />
                <Skull size={80} className="text-terminal-green relative animate-pulse" />
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-black italic tracking-tighter text-white">RESTRICTED_ACCESS</h1>
                <p className="text-text-dim text-xs uppercase tracking-[0.3em] font-bold">Authorized personnel only</p>
                <div className="h-px bg-border-dim w-32 mx-auto" />
              </div>
              <div className="space-y-4">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="ENTER ACCESS KEY"
                  className={cn(
                    "w-full bg-black border-2 p-4 text-center text-terminal-green outline-none transition-all placeholder:text-border-dim",
                    isError ? "border-red-500 animate-shake" : "border-border-dim focus:border-terminal-green"
                  )}
                />
                
                <button
                  onClick={handleLogin}
                  className="w-full py-4 border-2 border-terminal-green text-terminal-green font-bold uppercase tracking-widest hover:bg-terminal-green hover:text-black transition-all active:scale-95 group relative"
                >
                  <span className="relative z-10">Initialize Handshake</span>
                  <div className="absolute inset-0 bg-terminal-green opacity-0 group-hover:opacity-10 transition-opacity" />
                </button>
                
                {isError && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-[10px] uppercase font-bold tracking-widest"
                  >
                    Access Denied: Invalid Vector Key
                  </motion.p>
                )}
              </div>
            </motion.div>
          )}

          {stage === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8 text-center"
            >
              <div className="relative inline-block">
                <Fingerprint size={120} className="text-terminal-green" />
                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-terminal-green shadow-[0_0_15px_#00ff41]"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div className="space-y-4">
                <div className="text-lg font-bold text-white uppercase tracking-widest">Scanning Biometrics...</div>
                <div className="w-full h-1 bg-border-dim rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-terminal-green"
                    animate={{ width: `${biometricProgress}%` }}
                  />
                </div>
                <div className="text-[10px] text-text-dim font-bold">{biometricProgress}% MATCHED</div>
              </div>
            </motion.div>
          )}

          {stage === 'decrypting' && (
            <motion.div
              key="decrypting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 w-full"
            >
              <div className="flex items-center gap-3 mb-6 bg-border-dim/20 p-4 border border-border-dim">
                <Lock className="text-terminal-green animate-pulse" size={24} />
                <div>
                  <div className="text-sm font-bold text-white uppercase">Exploiting Kernel...</div>
                  <div className="text-[10px] text-text-dim">BYPASS_V4 ACTIVE</div>
                </div>
              </div>
              <div className="bg-black border border-border-dim p-4 h-48 overflow-y-auto space-y-1 scrollbar-hide">
                {handshakeLog.map((log, i) => (
                  <div key={i} className="text-[10px] text-terminal-green opacity-80 flex gap-2">
                    <span className="text-text-dim">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                    {log}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {stage === 'access' && (
            <motion.div
              key="access"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-6"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-terminal-green rounded-full animate-ping opacity-20" />
                <Unlock size={80} className="text-terminal-green" />
              </div>
              <div className="space-y-2">
                <h1 className="text-5xl font-black italic tracking-tighter text-white">GRANTED</h1>
                <div className="text-terminal-green font-bold uppercase tracking-[0.4em] text-xs">Welcome Agent_04</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-10 text-[10px] text-text-dim/50 uppercase font-bold tracking-widest hidden md:block">
        Ghost_Node: 42.10.99.1 (Encrypted)
      </div>
      <div className="absolute bottom-10 right-10 text-[10px] text-text-dim/50 uppercase font-bold tracking-widest hidden md:block">
        Security_Protocol: 0xDEADBEEF
      </div>
    </div>
  );
};
