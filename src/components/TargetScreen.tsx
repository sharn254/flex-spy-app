import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, AlertTriangle, Fingerprint, Eye, EyeOff } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TargetScreen = () => {
  const [step, setStep] = useState(0);
  const [fakeProgress, setFakeProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (step < 3) {
        setStep(s => s + 1);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setFakeProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setStep(3);
            return 100;
          }
          return p + 0.5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  useEffect(() => {
    if (step === 3) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#065f46', '#10b981']
      });
    }
  }, [step]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center p-4 z-50 overflow-hidden hacker-bg">
      <div className="scan-line absolute top-0 left-0 w-full z-10 opacity-30 pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div 
            key="s0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center space-y-6"
          >
            <div className="relative inline-block">
              <Shield size={80} className="text-white mx-auto animate-pulse" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-dashed border-zinc-700 rounded-full"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-sans font-bold text-white tracking-tighter">System Verification</h1>
              <p className="text-zinc-500 font-mono text-sm animate-pulse">Establishing handshake...</p>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div 
            key="s1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-8 max-w-md w-full"
          >
            <div className="flex justify-center gap-4">
              <Lock size={40} className="text-zinc-600" />
              <Fingerprint size={40} className="text-green-500 animate-bounce" />
              <AlertTriangle size={40} className="text-zinc-600" />
            </div>
            <div className="bg-zinc-900 p-6 rounded-2xl border border-white/10 space-y-4">
              <h2 className="text-xl font-bold text-white">Security Patch Required</h2>
              <p className="text-sm text-zinc-400">
                To continue, your browser requires a security certificate update. 
                Applying patch v4.2.0...
              </p>
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, delay: i * 0.1 }}
                    className="flex-1 h-8 bg-green-500 rounded-sm"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="s2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg"
          >
            <div className="font-mono text-[10px] md:text-xs text-green-500 mb-8 space-y-1">
              <div>[SYSTEM] EXPLOITING KERNEL STACK...</div>
              <div>[EXPLOIT] ROP CHAIN ESTABLISHED.</div>
              <div>[NETWORK] INTERCEPTING PACKETS...</div>
              <div>[AUTH] BYPASSING MFA...</div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl font-bold text-white tracking-tighter">HACKING...</h2>
                  <p className="text-green-500 uppercase tracking-widest text-xs font-bold">Data Extraction in Progress</p>
                </div>
                <div className="text-4xl font-sans font-black text-green-500">{Math.floor(fakeProgress)}%</div>
              </div>
              <div className="h-4 bg-zinc-900 border border-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-600 to-green-400"
                  animate={{ width: `${fakeProgress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="s3"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="inline-flex items-center justify-center p-6 bg-green-500 rounded-full shadow-[0_0_50px_rgba(34,197,94,0.5)]">
              <Eye size={60} className="text-black" />
            </div>
            <div className="space-y-2">
              <h1 className="text-5xl font-sans font-black text-white tracking-tighter italic">PWNED!</h1>
              <p className="text-green-500 font-bold uppercase tracking-[0.3em] font-sans">Access Granted</p>
            </div>
            <p className="text-zinc-500 text-sm max-w-xs mx-auto">
              Welcome to the simulated world of Flex Spy. 
              This is a prank demonstration.
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-colors uppercase tracking-widest text-xs"
            >
              Back to Dashboard
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
