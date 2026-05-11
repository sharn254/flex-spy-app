import React, { useState } from 'react';
import { Upload, File, ShieldCheck, X, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

export const FileUploader = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string, size: string }[]>([]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const newFiles = Array.from(e.dataTransfer.files).map(f => ({
      name: f.name,
      size: (f.size / 1024).toFixed(1) + ' KB'
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
    toast.success("FILE_INTERCEPTED: UPLOAD_SUCCESS", {
      description: `${newFiles.length} binary volumes added to database.`
    });
  };

  return (
    <div className="bg-[#050505] border border-border-dim p-4 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Upload size={14} className="text-terminal-green" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-terminal-green">Binary_Handshake_Dump</span>
        </div>
        <AlertCircle size={12} className="text-text-dim" />
      </div>

      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "h-32 border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all cursor-pointer",
          isDragging ? "bg-terminal-green/5 border-terminal-green" : "border-border-dim hover:border-text-dim"
        )}
      >
        <Upload size={24} className={isDragging ? "text-terminal-green" : "text-border-dim"} />
        <div className="text-[9px] uppercase font-bold text-text-dim text-center">
          Drop target payloads here<br/>
          <span className="opacity-50">Handshake binary / Encrypted archives</span>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-1">
          {files.map((file, i) => (
            <div key={i} className="flex justify-between items-center p-2 bg-black border border-border-dim text-[9px] font-mono group">
              <div className="flex items-center gap-2 text-white">
                <File size={12} className="text-text-dim" />
                {file.name}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-text-dim">{file.size}</span>
                <ShieldCheck size={12} className="text-terminal-green opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
