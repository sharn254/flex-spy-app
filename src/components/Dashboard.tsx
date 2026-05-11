import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HackerTerminal, StatsGrid } from './HackerUI';
import { QRManager } from './QRManager';
import { SystemMonitor } from './SystemMonitor';
import { AIAssistant } from './AIAssistant';
import { FileUploader } from './FileUploader';
import { InterceptedActions } from './InterceptedActions';
import { FileSystemBrowser } from './FileSystemBrowser';
import { LocationTracker } from './LocationTracker';
import { useApp } from '../context/AppContext';
import { Plus, X, Laptop, Smartphone, Tablet } from 'lucide-react';
import { toast } from 'sonner';

export const Dashboard = () => {
  const { targets, addTarget, removeTarget } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTargetName, setNewTargetName] = useState('');
  const [newTargetIP, setNewTargetIP] = useState('');

  const handleAdd = () => {
    if (!newTargetName || !newTargetIP) {
      toast.error("VALIDATION_ERROR", { description: "All vector fields required." });
      return;
    }
    addTarget({ device: newTargetName, ip: newTargetIP });
    setNewTargetName('');
    setNewTargetIP('');
    setShowAddModal(false);
    toast.info("VECTOR_INITIALIZED", { description: "Handshake sequence started." });
  };

  return (
    <div className="grid grid-cols-12 h-full relative">
      {/* Sidebar: Target List */}
      <section className="col-span-12 md:col-span-3 border-r border-border-dim bg-[#020202] flex flex-col h-full overflow-hidden">
        <div className="p-3 border-b border-border-dim bg-[#080808] text-[10px] flex justify-between font-bold">
          <span>ACTIVE_TARGETS</span>
          <span className="animate-pulse text-red-500">● LIVE</span>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-hide">
          {targets.map((target) => (
            <div key={target.id} className={`p-2 border ${target.status === 'ONLINE' ? 'border-terminal-green bg-[#001a00]' : 'border-border-dim opacity-60'} text-[11px] flex justify-between items-center group cursor-crosshair hover:bg-terminal-green/5 transition-all`}>
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="p-1.5 bg-border-dim/20 rounded shrink-0">
                  <Smartphone size={10} className="text-text-dim" />
                </div>
                <div className="overflow-hidden">
                  <span className="block font-bold text-white truncate max-w-[100px]">{target.device}</span>
                  <span className="text-[10px] text-text-dim truncate">{target.ip}</span>
                </div>
              </div>
              <div className="text-right flex flex-col items-end shrink-0">
                <button 
                  onClick={() => removeTarget(target.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-red-500/10 rounded transition-all"
                >
                  <X size={10} />
                </button>
                <div className="flex flex-col items-end">
                   <span className="text-[9px] text-text-dim uppercase font-bold">{target.status}</span>
                   <span className="text-[8px] text-text-dim">{target.latency}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="mt-4 pt-4 border-t border-border-dim">
            <button 
              onClick={() => setShowAddModal(true)}
              className="w-full py-2 border border-terminal-green text-[10px] hover:bg-terminal-green hover:text-black uppercase font-bold tracking-widest transition-colors shadow-[0_0_10px_rgba(34,197,94,0.1)]"
            >
              + Add New Vector
            </button>
          </div>
        </div>
        <div className="h-24 p-3 border-t border-border-dim bg-[#050505] overflow-hidden">
          <span className="text-[9px] block mb-1 text-text-dim font-bold">SIGNAL_ISO_STRENGTH</span>
          <div className="flex items-end gap-1 h-12">
            {[3, 6, 10, 8, 12, 4, 9, 7].map((h, i) => (
              <div key={i} className="flex-1 bg-terminal-green" style={{ height: `${h * 3}px` }}></div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Console */}
      <section className="col-span-12 md:col-span-6 flex flex-col bg-black border-r border-border-dim h-full overflow-y-auto scrollbar-hide">
        <div className="p-4 space-y-4">
          <SystemMonitor />
          <LocationTracker />
          <InterceptedActions />
          <FileSystemBrowser />
          <QRManager />
          <HackerTerminal />
          <StatsGrid />
        </div>
      </section>

      {/* Sidebar: Intelligence & Intercept */}
      <section className="col-span-12 md:col-span-3 bg-[#020202] flex flex-col h-full overflow-hidden">
        <div className="p-3 border-b border-border-dim bg-[#080808] text-[10px] font-bold">
          INTEL_HUB_V2
        </div>
        <div className="flex-1 p-3 space-y-4 overflow-y-auto scrollbar-hide">
          <AIAssistant />
          <FileUploader />
          
          <div className="space-y-2">
            <span className="text-[9px] text-text-dim uppercase font-bold tracking-widest">Gallery_Handshake</span>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-[#050505] border border-border-dim flex items-center justify-center text-[8px] opacity-40 hover:opacity-100 transition-opacity cursor-crosshair group relative">
                  <div className="absolute inset-0 bg-terminal-green/10 opacity-0 group-hover:opacity-100" />
                  [RAW_DATA_00{i}]
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-3 bg-red-900/5 border-t border-border-dim">
          <button className="w-full py-2 border border-red-500 text-red-500 text-[10px] font-bold uppercase hover:bg-red-500 hover:text-black transition-colors active:scale-95">
            Purge All Encrypted Nodes
          </button>
        </div>
      </section>

      {/* Add Target Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm border border-border-dim bg-black p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-border-dim pb-3">
              <span className="text-xs font-bold text-terminal-green uppercase tracking-widest">_Add_New_Vector</span>
              <button onClick={() => setShowAddModal(false)} className="text-text-dim hover:text-white">
                <X size={16} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] text-text-dim uppercase font-bold">Device_Identifier</label>
                <input 
                  type="text" 
                  value={newTargetName}
                  onChange={(e) => setNewTargetName(e.target.value)}
                  placeholder="e.g. Galaxy S24"
                  className="w-full bg-black border border-border-dim p-3 text-[10px] text-terminal-green outline-none focus:border-terminal-green transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-text-dim uppercase font-bold">IP_Address</label>
                <input 
                  type="text" 
                  value={newTargetIP}
                  onChange={(e) => setNewTargetIP(e.target.value)}
                  placeholder="e.g. 192.168.1.105"
                  className="w-full bg-black border border-border-dim p-3 text-[10px] text-terminal-green outline-none focus:border-terminal-green transition-all"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleAdd}
                className="flex-1 py-3 bg-terminal-green text-black font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all active:scale-95"
              >
                Infect Agent
              </button>
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 border border-border-dim text-white font-bold uppercase tracking-widest text-[10px] hover:bg-border-dim transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
