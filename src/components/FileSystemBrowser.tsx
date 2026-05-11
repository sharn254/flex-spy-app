import React, { useState } from 'react';
import { Folder, File, Download, ChevronLeft, HardDrive, ShieldCheck, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  size?: string;
  children?: FileNode[];
}

const mockFS: FileNode[] = [
  {
    name: 'root',
    type: 'folder',
    children: [
      {
        name: 'DCIM',
        type: 'folder',
        children: [
          { name: 'IMG_001.jpg', type: 'file', size: '2.4MB' },
          { name: 'IMG_002.jpg', type: 'file', size: '3.1MB' },
          { name: 'VID_004.mp4', type: 'file', size: '42.0MB' },
        ]
      },
      {
        name: 'Documents',
        type: 'folder',
        children: [
          { name: 'bank_statement.pdf', type: 'file', size: '1.2MB' },
          { name: 'passwords.txt', type: 'file', size: '4KB' },
          { name: 'notes.docx', type: 'file', size: '15KB' },
        ]
      },
      {
        name: 'System',
        type: 'folder',
        children: [
          { name: 'config.plist', type: 'file', size: '12KB' },
          { name: 'logs.db', type: 'file', size: '850KB' },
        ]
      },
      { name: 'authorized_keys', type: 'file', size: '1KB' },
    ]
  }
];

export const FileSystemBrowser = () => {
  const [history, setHistory] = useState<FileNode[][]>([mockFS]);
  const [downloading, setDownloading] = useState<string | null>(null);

  const currentLevel = history[history.length - 1];

  const navigateTo = (node: FileNode) => {
    if (node.type === 'folder' && node.children) {
      setHistory([...history, node.children]);
    }
  };

  const goBack = () => {
    if (history.length > 1) {
      setHistory(history.slice(0, -1));
    }
  };

  const handleDownload = (name: string) => {
    setDownloading(name);
    setTimeout(() => {
      setDownloading(null);
      toast.success("FILE_EXTRACTED", {
        description: `${name} downloaded to local buffer.`
      });
    }, 2000);
  };

  return (
    <div className="bg-[#050505] border border-border-dim flex flex-col h-[400px]">
      <div className="p-3 border-b border-border-dim bg-[#080808] flex items-center justify-between">
        <div className="flex items-center gap-2 text-terminal-green">
          <HardDrive size={14} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Target_File_System</span>
        </div>
        <div className="flex items-center gap-2 text-text-dim">
          <Database size={12} />
          <span className="text-[8px] uppercase font-bold">Mount_Point: /mnt/sdcard</span>
        </div>
      </div>

      <div className="p-2 border-b border-border-dim bg-black/50 flex items-center gap-2">
        {history.length > 1 && (
          <button 
            onClick={goBack}
            className="p-1 hover:bg-terminal-green hover:text-black text-terminal-green transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
        )}
        <div className="text-[9px] text-text-dim truncate font-mono">
          {history.length === 1 ? 'ROOT_DIR' : `ROOT / ... / LEVEL_${history.length}`}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 font-mono scrollbar-hide">
        <AnimatePresence mode="popLayout">
          {currentLevel.map((node, i) => (
            <motion.div
              key={node.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center justify-between p-2 border border-transparent hover:border-border-dim hover:bg-white/5 transition-all cursor-pointer group"
              onClick={() => node.type === 'folder' ? navigateTo(node) : null}
            >
              <div className="flex items-center gap-3">
                {node.type === 'folder' ? (
                  <Folder size={14} className="text-yellow-500" />
                ) : (
                  <File size={14} className="text-text-dim" />
                )}
                <div className="flex flex-col">
                  <span className="text-[10px] text-white font-bold">{node.name}</span>
                  {node.size && <span className="text-[8px] text-text-dim uppercase">{node.size}</span>}
                </div>
              </div>
              
              {node.type === 'file' && (
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDownload(node.name); }}
                  disabled={!!downloading}
                  className={cn(
                    "p-1.5 border border-border-dim transition-all active:scale-90",
                    downloading === node.name ? "animate-pulse border-terminal-green text-terminal-green" : "hover:border-terminal-green hover:text-terminal-green text-text-dim"
                  )}
                >
                  {downloading === node.name ? <ShieldCheck size={14} /> : <Download size={14} />}
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-2 border-t border-border-dim bg-[#080808] flex justify-between items-center text-[8px] text-text-dim font-bold uppercase">
        <span>FS_Type: Ext4</span>
        {downloading && <span className="text-terminal-green animate-pulse">Downloading: {downloading}...</span>}
        <span>Available: 124GB</span>
      </div>
    </div>
  );
};
