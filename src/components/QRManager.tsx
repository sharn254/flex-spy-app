import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'motion/react';
import { QrCode, Link as LinkIcon, Copy, Check } from 'lucide-react';

export const QRManager = () => {
  const [copied, setCopied] = useState(false);
  const payloadUrl = `${window.location.origin}/target`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(payloadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#050505] border border-border-dim p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <QrCode className="text-terminal-green" size={16} />
          <h2 className="text-sm font-bold text-white uppercase tracking-widest">Deployment_Module</h2>
        </div>
        <div className="text-[10px] text-text-dim font-bold animate-pulse">VECTOR_STATUS: READY</div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="flex flex-col items-center justify-center p-3 border border-dashed border-terminal-green/50 bg-black group transition-all hover:bg-terminal-green/5">
          <div className="bg-white p-1">
            <QRCodeSVG 
              value={payloadUrl} 
              size={120}
              level="H"
              includeMargin={false}
            />
          </div>
          <div className="mt-2 text-[9px] text-text-dim font-bold uppercase tracking-widest group-hover:text-terminal-green">Scannable_Exploit</div>
        </div>

        <div className="md:col-span-2 flex flex-col justify-center space-y-3">
          <div className="space-y-1">
            <label className="text-[9px] text-text-dim uppercase font-bold tracking-widest">Intercept_Vector_URL</label>
            <div className="flex gap-1">
              <div className="flex-1 bg-black border border-border-dim p-2 text-[10px] truncate font-mono text-terminal-green">
                {payloadUrl}
              </div>
              <button 
                onClick={copyToClipboard}
                className="px-3 bg-border-dim hover:bg-terminal-green hover:text-black transition-all text-terminal-green"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          <p className="text-[10px] text-text-dim/60 leading-tight">
            Target scan initiates binary-to-handshake tunnel. Avoid detection by recycling vectors every 120 seconds.
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button className="text-[10px] uppercase font-bold py-2 bg-terminal-green text-black hover:bg-white transition-all active:scale-95 shadow-[0_0_15px_rgba(0,255,65,0.2)]">
              Inject via Link
            </button>
            <button className="text-[10px] uppercase font-bold py-2 border border-border-dim text-white hover:border-terminal-green transition-all active:scale-95">
              Secure Phish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
