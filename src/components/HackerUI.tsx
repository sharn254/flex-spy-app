import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldAlert, Cpu, Activity, Database, Wifi } from 'lucide-react';

const LOG_MESSAGES = [
  "INITIALIZING EXPLOIT KERNEL...",
  "CONNECTING VIA ANONYMOUS PROXY 192.168.1.104...",
  "BYPASSING FIREWALL LAYER 3...",
  "INJECTING REMOTE ACCESS TROJAN (RAT)...",
  "ESTABLISHING SECURE TUNNEL...",
  "CRACKING RSA-4096 ENCRYPTION...",
  "ACCESSING SYSTEM PARTITION...",
  "DOWNLOADING USER DATA...",
  "UPLOADING DATA TO ENCRYPTED CLOUD...",
  "BYPASSING BIOMETRIC SECURITY...",
  "DUMPING CONTACTS...",
  "EXTRACTING BROWSER HISTORY...",
  "PATCHING SYSTEM LOGS...",
  "DELETING TRACES...",
  "STABILIZING CONNECTION...",
];

export const HackerTerminal = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      if (currentProgress < 100) {
        currentProgress += Math.random() * 5;
        setProgress(Math.min(currentProgress, 100));
        
        if (Math.random() > 0.7) {
          setLogs(prev => [...prev, LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)]]);
        }
      } else {
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black rounded-none p-3 border border-border-dim font-mono text-[10px] h-[300px] flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-gradient-to-b from-terminal-green/5 to-transparent"></div>
      
      <div className="flex items-center justify-between mb-3 border-b border-border-dim pb-2 z-10">
        <div className="flex items-center gap-2">
          <Terminal size={12} className="text-terminal-green" />
          <span className="uppercase font-bold tracking-[0.2em] text-terminal-green">Console::Output</span>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-border-dim"></div>
          <div className="w-2 h-2 rounded-full bg-border-dim"></div>
          <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse"></div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-1 mb-3 scrollbar-hide z-10"
      >
        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-text-dim flex gap-2"
            >
              <span className="text-border-dim font-bold">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
              <span className={i === logs.length - 1 ? 'text-terminal-green' : ''}>{log}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="space-y-1 z-10">
        <div className="flex justify-between text-[9px] uppercase font-bold text-text-dim">
          <span>Buffer_Flush_Status</span>
          <span className="text-terminal-green">{Math.floor(progress)}%</span>
        </div>
        <div className="w-full h-1 bg-border-dim overflow-hidden">
          <motion.div 
            className="h-full bg-terminal-green shadow-[0_0_8px_#00ff41]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const StatsGrid = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {[
        { label: "Sync", value: "98.4%", icon: Activity },
        { label: "Crypt", value: "AES-256", icon: ShieldAlert },
        { label: "Proc", value: "42%", icon: Cpu },
        { label: "Vector", value: "LINK_V2", icon: Wifi },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="bg-[#050505] border border-border-dim p-3 flex flex-col gap-1 items-start relative group hover:border-terminal-green transition-colors"
        >
          <div className="text-[8px] uppercase text-text-dim font-bold tracking-widest">{item.label}</div>
          <div className="text-lg font-bold text-white tracking-tighter leading-none">{item.value}</div>
          <item.icon size={12} className="absolute top-3 right-3 text-border-dim group-hover:text-terminal-green transition-colors" />
        </motion.div>
      ))}
    </div>
  );
};
