'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload as UploadIcon, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { getFileType } from '@/lib/bookUtils';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
}

export function UploadArea({ onFileSelect }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = useCallback((file: File) => {
    const type = getFileType(file.name);
    if (!type) return;

    setProcessing(file.name);
    setTimeout(() => {
      setProcessing(null);
      setProcessed((prev) => [...prev, file.name]);
      onFileSelect(file);
    }, 1500);
  }, [onFileSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach(processFile);
  }, [processFile]);

  const handleClick = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(processFile);
  }, [processFile]);

  return (
    <div className="space-y-4">
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={{
          scale: isDragging ? 1.02 : 1,
          borderColor: isDragging ? '#6366f1' : '#27272a',
          boxShadow: isDragging ? '0 0 40px rgba(99, 102, 241, 0.3)' : 'none',
        }}
        className="relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all bg-background-surface/50"
      >
        <input
          type="file"
          accept=".epub,.pdf"
          onChange={handleClick}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          multiple
        />
        
        <motion.div
          animate={{
            y: isDragging ? -10 : 0,
          }}
          className="flex flex-col items-center gap-4"
        >
          <div className={`p-4 rounded-2xl ${isDragging ? 'gradient-bg' : 'bg-background-surface'}`}>
            <UploadIcon className={`w-8 h-8 ${isDragging ? 'text-white' : 'text-accent-primary'}`} />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              {isDragging ? 'Déposez vos livres ici' : 'Glissez-déposez vos livres'}
            </h3>
            <p className="text-text-secondary text-sm">
              Formats supportés : EPUB, PDF
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gradient-bg px-6 py-3 rounded-xl text-white font-medium shadow-glow hover:shadow-glow-lg transition-shadow"
          >
            Ou cliquez pour sélectionner
          </motion.button>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {(processing || processed.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-2"
          >
            {processing && (
              <div className="flex items-center gap-3 p-4 bg-background-surface rounded-xl">
                <Loader2 className="w-5 h-5 text-accent-primary animate-spin" />
                <span className="text-text-primary">{processing}</span>
              </div>
            )}
            
            {processed.map((fileName, index) => (
              <motion.div
                key={fileName}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 bg-background-surface rounded-xl"
              >
                <CheckCircle className="w-5 h-5 text-green-400" />
                <FileText className="w-5 h-5 text-text-secondary" />
                <span className="text-text-primary flex-1">{fileName}</span>
                <span className="text-xs text-text-secondary">Prêt</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
