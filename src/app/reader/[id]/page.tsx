'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { ReaderEpub } from '@/components/ReaderEpub';
import { ReaderPdf } from '@/components/ReaderPdf';

export default function ReaderPage() {
  const params = useParams();
  const router = useRouter();
  const { books } = useApp();
  const [book, setBook] = useState<typeof books[0] | undefined>(undefined);

  useEffect(() => {
    const foundBook = books.find((b) => b.id === params.id);
    if (foundBook) {
      setBook(foundBook);
      if (foundBook.status === 'toread') {
        // Update status to reading when opening
      }
    } else {
      router.push('/library');
    }
  }, [params.id, books, router]);

  if (!book) {
    return (
      <div className="h-screen w-full bg-background-primary flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-text-secondary">Chargement du livre...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-background-primary overflow-hidden">
      <button
        onClick={() => router.push('/library')}
        className="absolute top-4 left-4 z-50 p-3 rounded-full bg-background-surface/80 backdrop-blur hover:bg-background-surface transition-all text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {book.fileType === 'epub' ? (
        <ReaderEpub bookId={book.id} filePath={book.filePath} />
      ) : (
        <ReaderPdf bookId={book.id} filePath={book.filePath} />
      )}
    </div>
  );
}
