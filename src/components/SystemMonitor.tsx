import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Activity, Zap, Cpu, Network } from 'lucide-react';

const generateData = () => {
  return [...Array(20)].map((_, i) => ({
    time: i,
    cpu: 40 + Math.random() * 30,
    ram: 60 + Math.random() * 20,
    net: Math.random() * 100,
  }));
};

export const SystemMonitor = () => {
  const [data, setData] = useState(generateData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1), {
          time: prev[prev.length - 1].time + 1,
          cpu: 40 + Math.random() * 30,
          ram: 60 + Math.random() * 20,
          net: Math.random() * 100,
        }];
        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-[#050505] border border-border-dim p-4 flex flex-col gap-4">
        <div className="flex justify-between items-center bg-[#080808] -mx-4 -mt-4 p-3 border-b border-border-dim">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-terminal-green" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-terminal-green">Processor_Load</span>
          </div>
          <span className="text-[10px] text-text-dim">FREQ: 4.2GHz</span>
        </div>
        <div className="h-48 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#003b00" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid #003b00', fontSize: '10px' }}
                itemStyle={{ color: '#00ff41' }}
              />
              <Area 
                type="monotone" 
                dataKey="cpu" 
                stroke="#00ff41" 
                fill="#00ff41" 
                fillOpacity={0.1} 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#050505] border border-border-dim p-4 flex flex-col gap-4">
        <div className="flex justify-between items-center bg-[#080808] -mx-4 -mt-4 p-3 border-b border-border-dim">
          <div className="flex items-center gap-2">
            <Network size={14} className="text-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">Network_Throughput</span>
          </div>
          <span className="text-[10px] text-text-dim">RX: 4.2GB/S</span>
        </div>
        <div className="h-48 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#003b00" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid #003b00', fontSize: '10px' }}
                itemStyle={{ color: '#3b82f6' }}
              />
              <Line 
                type="stepAfter" 
                dataKey="net" 
                stroke="#3b82f6" 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
