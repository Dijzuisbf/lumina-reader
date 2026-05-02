'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, List, X } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ProgressBar } from './ProgressBar';
import { useApp } from '@/contexts/AppContext';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface ReaderPdfProps {
  bookId: string;
  filePath: string;
}

export function ReaderPdf({ bookId, filePath }: ReaderPdfProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.2);
  const [showToc, setShowToc] = useState(false);
  const { updateBook } = useApp();

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    const savedPage = localStorage.getItem(`book_${bookId}_page`);
    if (savedPage) {
      setPageNumber(Number(savedPage));
    }
  };

  useEffect(() => {
    const progress = Math.round((pageNumber / numPages) * 100);
    if (progress > 0) {
      updateBook(bookId, {
        progress,
        lastReadAt: Date.now(),
      });
      localStorage.setItem(`book_${bookId}_page`, pageNumber.toString());
    }
  }, [pageNumber, numPages, bookId]);

  const goToPrev = () => setPageNumber((prev) => Math.max(prev - 1, 1));
  const goToNext = () => setPageNumber((prev) => Math.min(prev + 1, numPages));
  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 2));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.8));

  return (
    <div className="relative h-full flex flex-col bg-background-primary overflow-hidden">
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
            Page {pageNumber} / {numPages}
          </span>
        </div>

        <div className="flex-1 mx-8">
          <ProgressBar progress={(pageNumber / numPages) * 100} size="sm" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={zoomOut}
            className="p-2 rounded-lg hover:bg-background-surface transition-colors text-text-secondary"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={zoomIn}
            className="p-2 rounded-lg hover:bg-background-surface transition-colors text-text-secondary"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      <div className="flex-1 overflow-auto flex items-center justify-center p-4 pt-20 pb-20">
        <Document
          file={filePath}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex items-center gap-3 text-text-secondary">
              <div className="w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
              Chargement du PDF...
            </div>
          }
          error={
            <div className="text-red-400">
              Erreur lors du chargement du PDF
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            scale={scale}
            className="shadow-2xl rounded-lg"
            renderAnnotationLayer={false}
            renderTextLayer={false}
          />
        </Document>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={goToPrev}
          disabled={pageNumber <= 1}
          className="p-3 rounded-full bg-background-surface/90 backdrop-blur border border-border hover:bg-background-surface transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-6 h-6 text-text-primary" />
        </button>

        <span className="px-4 py-2 bg-background-surface/90 backdrop-blur rounded-xl text-text-primary font-medium">
          {pageNumber} / {numPages}
        </span>

        <button
          onClick={goToNext}
          disabled={pageNumber >= numPages}
          className="p-3 rounded-full bg-background-surface/90 backdrop-blur border border-border hover:bg-background-surface transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
              <h3 className="font-semibold text-text-primary">Pages</h3>
              <button
                onClick={() => setShowToc(false)}
                className="p-1 rounded-lg hover:bg-background-surface text-text-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto h-full pb-20">
              {Array.from({ length: numPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    setPageNumber(page);
                    setShowToc(false);
                  }}
                  className={`w-full text-left px-4 py-3 transition-colors ${
                    page === pageNumber
                      ? 'bg-accent-primary/10 text-accent-primary'
                      : 'text-text-secondary hover:bg-background-surface hover:text-text-primary'
                  }`}
                >
                  Page {page}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
