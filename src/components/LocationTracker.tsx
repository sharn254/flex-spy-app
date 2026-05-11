import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Crosshair, Globe, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const LocationTracker = () => {
  const [coords, setCoords] = useState({ lat: 34.0522, lng: -118.2437 });
  const [accuracy, setAccuracy] = useState(5.2);
  const [address, setAddress] = useState("Resolving...");

  useEffect(() => {
    const interval = setInterval(() => {
      setCoords(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.0005,
        lng: prev.lng + (Math.random() - 0.5) * 0.0005,
      }));
      setAccuracy(prev => Math.max(1.2, prev + (Math.random() - 0.5)));
    }, 3000);

    const addrInterval = setInterval(() => {
      const locations = [
        "725 S Figueroa St, Los Angeles, CA",
        "W 7th St & S Flower St, LA",
        "Grand Hope Park, 919 S Grand Ave",
        "Standard Hotel, 550 S Flower St"
      ];
      setAddress(locations[Math.floor(Math.random() * locations.length)]);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(addrInterval);
    };
  }, []);

  return (
    <div className="bg-[#050505] border border-border-dim flex flex-col h-[350px] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
          {[...Array(100)].map((_, i) => (
            <div key={i} className="border border-terminal-green/20" />
          ))}
        </div>
      </div>

      <div className="p-3 border-b border-border-dim bg-[#080808] flex items-center justify-between z-10">
        <div className="flex items-center gap-2 text-terminal-green">
          <Crosshair size={14} className="animate-spin-slow" />
          <span className="text-[10px] font-bold uppercase tracking-widest">GPS_Vector_Tracking</span>
        </div>
        <div className="flex items-center gap-2 text-text-dim">
          <Shield size={12} className="text-blue-500" />
          <span className="text-[8px] uppercase font-bold">Signal_Lock: Stable</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 z-10">
        {/* Visual Map Grid */}
        <div className="flex-1 bg-black border border-border-dim relative group overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-px bg-terminal-green/20" />
             <div className="h-full w-px bg-terminal-green/20" />
          </div>
          
          <motion.div 
            className="absolute p-1 bg-red-500 rounded-full shadow-[0_0_15px_#ef4444]"
            animate={{ 
              x: (Math.random() - 0.5) * 50, 
              y: (Math.random() - 0.5) * 50 
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            style={{ left: '50%', top: '50%' }}
          >
            <div className="absolute -inset-4 bg-red-500/20 rounded-full animate-ping" />
          </motion.div>

          <div className="absolute bottom-2 left-2 text-[8px] text-text-dim font-bold bg-black/80 px-1 border border-border-dim/50 uppercase">
            Map_Render: Vector_01
          </div>
        </div>

        {/* Coords & Info */}
        <div className="w-full md:w-48 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[8px] text-text-dim uppercase font-bold tracking-widest flex items-center gap-1">
                <MapPin size={8} /> Latitude
              </span>
              <div className="font-mono text-lg font-bold text-white tracking-tighter leading-none">
                {coords.lat.toFixed(6)}° N
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[8px] text-text-dim uppercase font-bold tracking-widest flex items-center gap-1">
                <Navigation size={8} /> Longitude
              </span>
              <div className="font-mono text-lg font-bold text-white tracking-tighter leading-none">
                {coords.lng.toFixed(6)}° W
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[8px] text-text-dim uppercase font-bold tracking-widest flex items-center gap-1">
                <Activity size={8} className="text-terminal-green" /> Accuracy
              </span>
              <div className="text-xs font-bold text-terminal-green leading-none">
                ± {accuracy.toFixed(1)}m
              </div>
            </div>
          </div>

          <div className="p-2 border border-border-dim bg-white/5 space-y-1">
            <span className="text-[8px] text-text-dim uppercase font-bold">Reverse_Geo_Resolve</span>
            <div className="text-[10px] text-white font-bold leading-tight break-words capitalize">
              {address}
            </div>
          </div>
        </div>
      </div>

      <div className="p-2 border-t border-border-dim bg-[#080808] flex justify-between items-center text-[8px] text-text-dim font-bold uppercase z-10">
        <div className="flex gap-4">
          <span>Speed: 4.2 km/h</span>
          <span>Alt: 21m</span>
        </div>
        <button className="text-terminal-green hover:underline flex items-center gap-1">
          <Globe size={10} /> Open_Sat_Link
        </button>
      </div>
    </div>
  );
};

const Activity = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
