import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { TargetScreen } from './components/TargetScreen';
import { LoginScreen } from './components/LoginScreen';
import { Ghost, ShieldAlert, Activity, Cpu, Eye, EyeOff, Zap } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { cn } from './lib/utils';
import { AppProvider } from './context/AppContext';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [stealth, setStealth] = useState(false);

  useEffect(() => {
    toast.success("SYSTEM_ENCRYPTED: SESSION_SECURE", {
      description: "Neural link established with Zurich_DC2",
    });
  }, []);

  const toggleStealth = () => {
    setStealth(!stealth);
    if (!stealth) {
      toast.warning("STEALTH_MODE: ACTIVE", {
        description: "Visual signatures minimized. CRT refresh rate optimized.",
      });
    } else {
      toast.info("STEALTH_MODE: DEACTIVATED");
    }
  };

  return (
    <div className={cn(
      "flex flex-col h-screen overflow-hidden border-4 border-border-dim bg-terminal-bg selection:bg-terminal-green selection:text-black font-mono transition-all duration-500",
      stealth ? "flicker-none contrast-125 brightness-75" : "flicker"
    )}>
      <div className="crt-overlay" />
      <Toaster 
        theme="dark" 
        richColors 
        position="top-right" 
        toastOptions={{
          style: { background: '#020202', border: '1px solid #003b00', color: '#00ff41', borderRadius: 0, fontFamily: 'monospace', fontSize: '10px' }
        }} 
      />
      <div className="scan-line absolute top-0 left-0 w-full z-10 opacity-30 pointer-events-none" />
      
      {/* Header */}
      <header className="h-16 border-b border-border-dim flex items-center justify-between px-6 bg-[#050505] z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-8 h-8 bg-terminal-green flex items-center justify-center text-black font-bold text-xl transition-transform active:scale-95">F</Link>
          <div>
            <h1 className="text-xl tracking-[0.2em] font-black uppercase text-terminal-green leading-none">
              Flex Spy <span className="text-[10px] bg-border-dim px-2 py-0.5 ml-2 border border-terminal-green">v4.2.0-STABLE</span>
            </h1>
            <p className="text-[10px] text-text-dim mt-1 font-bold">SYSTEM_OPERATIONAL // SECURE_ENCRYPTION_ENABLED</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleStealth}
            className={cn(
              "flex items-center gap-2 px-3 py-1 border transition-all active:scale-95",
              stealth ? "bg-terminal-green text-black border-terminal-green" : "text-text-dim border-border-dim hover:text-terminal-green hover:border-terminal-green"
            )}
          >
            {stealth ? <EyeOff size={14} /> : <Eye size={14} />}
            <span className="text-[10px] font-bold uppercase tracking-widest">{stealth ? 'Stealth_ON' : 'Stealth_OFF'}</span>
          </button>

          <div className="hidden lg:flex gap-8 text-[11px] uppercase font-bold text-white">
            <div className="flex flex-col items-end"><span className="text-text-dim">Session</span><span>00:42:18</span></div>
            <div className="flex flex-col items-end"><span className="text-text-dim">Nodes</span><span>12/12</span></div>
            <div className="flex flex-col items-end hidden sm:flex"><span className="text-text-dim">Traffic</span><span>4.2 GB/S</span></div>
          </div>

          <div className="w-px h-8 bg-border-dim hidden md:block" />

          <button className="p-2 text-text-dim hover:text-terminal-green transition-colors">
            <Zap size={18} />
          </button>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 overflow-auto z-40 relative hacker-bg">
        {children}
      </main>

      {/* Footer Status Bar */}
      <footer className="h-8 border-t border-border-dim bg-[#050505] flex items-center px-4 justify-between text-[10px] uppercase tracking-tighter z-50 font-bold">
        <div className="flex gap-6">
          <span className="flex gap-2"><span className="text-text-dim">CPU:</span> 42%</span>
          <span className="flex gap-2"><span className="text-text-dim">RAM:</span> 1.8GB</span>
          <span className="flex gap-2 hidden sm:flex"><span className="text-text-dim">DISK:</span> 120GB/512GB</span>
        </div>
        <div className="flex gap-4 text-text-dim">
          <span className="hidden md:inline">ENCRYPTION: AES-256-GCM</span>
          <span className="hidden lg:inline">PROXY: 12.0.4.1 (G_NODE)</span>
          <span className="text-terminal-green">LOG_SAVED: {new Date().toLocaleTimeString()}</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AppProvider>
      <Router>
        {!isAuthenticated ? (
          <LoginScreen onLogin={() => setIsAuthenticated(true)} />
        ) : (
          <Routes>
            <Route path="/" element={
              <Layout>
                <Dashboard />
              </Layout>
            } />
            <Route path="/target" element={<TargetScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </Router>
    </AppProvider>
  );
}
