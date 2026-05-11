import React from 'react';
import { MessageSquare, Phone, Mail, Smartphone, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp, InterceptedAction } from '../context/AppContext';

export const InterceptedActions = () => {
  const { actions } = useApp();

  const getIcon = (type: InterceptedAction['type']) => {
    switch (type) {
      case 'whatsapp': return <MessageSquare size={14} className="text-green-500" />;
      case 'sms': return <Mail size={14} className="text-yellow-500" />;
      case 'call': return <Phone size={14} className="text-blue-500" />;
      case 'system': return <Smartphone size={14} className="text-purple-500" />;
    }
  };

  return (
    <div className="bg-[#050505] border border-border-dim flex flex-col h-[500px]">
      <div className="p-3 border-b border-border-dim bg-[#080808] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Smartphone size={14} className="text-terminal-green" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-terminal-green">Live_Telemetry_Feed</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield size={12} className="text-blue-500" />
          <span className="text-[8px] uppercase font-bold text-text-dim">Decrypt_Active</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 font-mono scrollbar-hide">
        <AnimatePresence initial={false}>
          {actions.map((action) => (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              className="group border border-border-dim/20 bg-black/40 p-2 hover:border-terminal-green/50 transition-all cursor-crosshair overflow-hidden"
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  {getIcon(action.type)}
                  <span className="text-[9px] font-black uppercase text-text-dim truncate max-w-[100px]">{action.target}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[8px] font-bold uppercase ${action.status === 'decrypting' ? 'text-yellow-500 animate-pulse' : 'text-terminal-green'}`}>
                    {action.status}
                  </span>
                  <span className="text-[8px] text-text-dim/50">{action.timestamp}</span>
                </div>
              </div>
              <p className="text-[10px] text-white/80 line-clamp-2">
                {action.status === 'decrypting' ? '************************************' : action.content}
              </p>
            </motion.div>
          ))}
          {actions.length === 0 && (
            <div className="h-full flex items-center justify-center text-text-dim text-[10px] uppercase font-bold animate-pulse">
              Waiting for handshake...
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2 border-t border-border-dim bg-[#080808] flex justify-between items-center">
        <span className="text-[8px] text-text-dim uppercase font-bold tracking-widest">Feed_Rate: {actions.length === 0 ? '0' : '1.2'} TPS</span>
        <button className="text-[8px] text-terminal-green uppercase font-bold hover:underline">Download_Log_Archive</button>
      </div>
    </div>
  );
};
