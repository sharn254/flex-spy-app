import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Target {
  id: string;
  ip: string;
  device: string;
  status: 'ONLINE' | 'OFFLINE' | 'PENDING';
  latency: string;
}

export interface InterceptedAction {
  id: string;
  type: 'whatsapp' | 'sms' | 'call' | 'system';
  target: string;
  content: string;
  timestamp: string;
  status: 'intercepted' | 'decrypting' | 'synced';
}

interface AppContextType {
  targets: Target[];
  addTarget: (target: Omit<Target, 'id' | 'status' | 'latency'>) => void;
  removeTarget: (id: string) => void;
  actions: InterceptedAction[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [targets, setTargets] = useState<Target[]>([
    { id: '1', ip: "192.168.1.104", device: "iPhone 14 Pro", status: "ONLINE", latency: "12ms" }
  ]);
  const [actions, setActions] = useState<InterceptedAction[]>([]);

  const addTarget = (newTarget: Omit<Target, 'id' | 'status' | 'latency'>) => {
    const target: Target = {
      ...newTarget,
      id: Math.random().toString(36).substr(2, 9),
      status: 'PENDING',
      latency: '---'
    };
    setTargets(prev => [...prev, target]);

    // Simulate online transition
    setTimeout(() => {
      setTargets(current => current.map(t => t.id === target.id ? { ...t, status: 'ONLINE', latency: `${Math.floor(Math.random() * 50) + 5}ms` } : t));
    }, 3000);
  };

  const removeTarget = (id: string) => {
    setTargets(prev => prev.filter(t => t.id !== id));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (targets.length === 0) return;
      
      const onlineTargets = targets.filter(t => t.status === 'ONLINE');
      if (onlineTargets.length === 0) return;

      const randomTarget = onlineTargets[Math.floor(Math.random() * onlineTargets.length)];
      const types: InterceptedAction['type'][] = ['whatsapp', 'sms', 'call', 'system'];
      const contents = [
        "Encrypted message intercepted.",
        "File 'id_scan.png' uploaded to cloud.",
        "Location updated: Target Moving.",
        "Voice memo recorded - length 0:45.",
        "Keylog detected: 'password123' typed.",
        "WhatsApp call started.",
      ];

      const newAction: InterceptedAction = {
        id: Math.random().toString(36).substr(2, 9),
        type: types[Math.floor(Math.random() * types.length)],
        target: randomTarget.device,
        content: contents[Math.floor(Math.random() * contents.length)],
        timestamp: new Date().toLocaleTimeString().split(' ')[0],
        status: 'decrypting'
      };

      setActions(prev => [newAction, ...prev.slice(0, 19)]);

      setTimeout(() => {
        setActions(current => current.map(a => a.id === newAction.id ? { ...a, status: 'synced' } : a));
      }, 2000);

    }, 4000);

    return () => clearInterval(interval);
  }, [targets]);

  return (
    <AppContext.Provider value={{ targets, addTarget, removeTarget, actions }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
