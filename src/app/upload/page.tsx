'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/contexts/AppContext';
import { UploadArea } from '@/components/UploadArea';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { generateId, getFileType, extractEpubMetadata } from '@/lib/bookUtils';

export default function UploadPage() {
  const { addBook } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    
    try {
      const fileType = getFileType(file.name);
      if (!fileType) {
        alert('Format non supporté. Veuillez utiliser un fichier EPUB ou PDF.');
        return;
      }

      let title = file.name.replace(/\.[^/.]+$/, '');
      let author = 'Auteur inconnu';

      if (fileType === 'epub') {
        try {
          const metadata = await extractEpubMetadata(file);
          title = metadata.title;
          author = metadata.author;
        } catch (e) {
          console.error('Erreur extraction metadata:', e);
        }
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const book = {
          id: generateId(),
          title,
          author,
          filePath: content,
          fileType,
          addedAt: Date.now(),
          progress: 0,
          status: 'toread' as const,
        };
        addBook(book);
        setTimeout(() => {
          window.location.href = '/library';
        }, 1000);
      };
      
      if (fileType === 'epub') {
        reader.readAsDataURL(file);
      } else {
        reader.readAsDataURL(file);
      }
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen animated-gradient">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <Header
        sidebarCollapsed={sidebarCollapsed}
        onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main
        className="pt-16 transition-all duration-300"
        style={{ paddingLeft: sidebarCollapsed ? 80 : 260 }}
      >
        <div className="p-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link href="/library">
              <button className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4">
                <ArrowLeft className="w-5 h-5" />
                Retour à la bibliothèque
              </button>
            </Link>
            <h1 className="text-4xl font-bold text-text-primary mb-2">
              Importer des livres
            </h1>
            <p className="text-text-secondary">
              Ajoutez vos fichiers EPUB et PDF à votre bibliothèque
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <UploadArea onFileSelect={handleFileSelect} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: FileText,
                title: 'EPUB',
                description: 'Format standard pour les livres numériques',
              },
              {
                icon: FileText,
                title: 'PDF',
                description: 'Documents préservant la mise en page',
              },
              {
                icon: FileText,
                title: 'Local',
                description: 'Vos données restent sur votre appareil',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="bg-background-surface rounded-2xl p-6 border border-border/50"
              >
                <item.icon className="w-8 h-8 text-accent-primary mb-4" />
                <h3 className="font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            >
              <div className="bg-background-surface rounded-2xl p-8 text-center">
                <div className="w-12 h-12 border-4 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-text-primary font-medium">Traitement du livre...</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
