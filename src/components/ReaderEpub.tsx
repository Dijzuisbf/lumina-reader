'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, List, Settings as SettingsIcon, X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { ProgressBar } from './ProgressBar';

interface ReaderEpubProps {
  bookId: string;
  filePath: string;
}

declare global {
  interface Window {
    ePub: (url: string | ArrayBuffer) => any;
  }
}

export function ReaderEpub({ bookId, filePath }: ReaderEpubProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [rendition, setRendition] = useState<any>(null);
  const [book, setBook] = useState<any>(null);
  const [showToc, setShowToc] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toc, setToc] = useState<any[]>([]);
  const [location, setLocation] = useState({ current: 0, total: 1 });
  const { settings, updateBook } = useApp();

  useEffect(() => {
    if (!viewerRef.current || !window.ePub) return;

    const loadBook = async () => {
      try {
        const loadedBook = window.ePub(filePath);
        setBook(loadedBook);

        const rendered = loadedBook.renderTo(viewerRef.current!, {
          width: '100%',
          height: '100%',
          fontSize: settings.fontSize,
          flow: 'paginated',
        });

        await rendered.display();
        setRendition(rendered);

        const metadata = await loadedBook.loaded.metadata;
        const navigation = await loadedBook.loaded.navigation;
        setToc(navigation.toc || []);

        rendition.on('relocated', (loc: any) => {
          const percentage = Math.round((loc.start.percentage || 0) * 100);
          setLocation({ current: percentage, total: 100 });
          updateBook(bookId, {
            progress: percentage,
            currentLocation: loc.start.cfi,
            lastReadAt: Date.now(),
          });
        });

        const storedLocation = localStorage.getItem(`book_${bookId}_location`);
        if (storedLocation) {
          rendition.display(storedLocation);
        }
      } catch (error) {
        console.error('Error loading EPUB:', error);
      }
    };

    loadBook();

    return () => {
      if (book) book.destroy();
    };
  }, [filePath, bookId, settings.fontSize]);

  const goToPrev = () => rendition?.prev();
  const goToNext = () => rendition?.next();

  const selectChapter = (href: string) => {
    rendition?.display(href);
    setShowToc(false);
  };

  return (
    <div className="relative h-full flex flex-col bg-background-primary">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-background-primary to-transparent"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowToc(true)}
            className="p-2 rounded-lg hover:bg-background-surface transition-colors text-text-secondary"
          >
            <List className="w-5 h-5" />
          </button>
          <span className="text-sm text-text-secondary">
            {location.current}%
          </span>
        </div>
        
        <div className="flex-1 mx-8">
          <ProgressBar progress={location.current} size="sm" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg hover:bg-background-surface transition-colors text-text-secondary"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      <div className="flex-1 relative">
        <div
          ref={viewerRef}
          className="w-full h-full"
          style={{
            fontFamily: settings.fontFamily,
            lineHeight: settings.lineHeight,
          }}
        />

        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background-surface/80 backdrop-blur hover:bg-background-surface transition-all opacity-0 hover:opacity-100 focus:opacity-100"
        >
          <ChevronLeft className="w-6 h-6 text-text-primary" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background-surface/80 backdrop-blur hover:bg-background-surface transition-all opacity-0 hover:opacity-100 focus:opacity-100"
        >
          <ChevronRight className="w-6 h-6 text-text-primary" />
        </button>
      </div>

      <AnimatePresence>
        {showToc && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="absolute top-0 left-0 bottom-0 w-80 bg-background-secondary border-r border-border z-50 overflow-hidden"
          >
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-text-primary">Table des matières</h3>
              <button
                onClick={() => setShowToc(false)}
                className="p-1 rounded-lg hover:bg-background-surface text-text-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto h-full pb-20">
              {toc.map((item, index) => (
                <button
                  key={index}
                  onClick={() => selectChapter(item.href)}
                  className="w-full text-left px-4 py-3 hover:bg-background-surface transition-colors text-text-secondary hover:text-text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background-surface border border-border rounded-2xl p-4 z-50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => updateBook(bookId, { status: 'completed' })}
                className="px-4 py-2 gradient-bg rounded-xl text-white text-sm font-medium"
              >
                Marquer comme terminé
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 rounded-lg hover:bg-background-secondary text-text-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
