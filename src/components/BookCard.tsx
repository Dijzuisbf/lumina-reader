'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Book as BookType } from '@/types';
import { ProgressBar } from './ProgressBar';
import { BookOpen, Trash2, Clock, CheckCircle } from 'lucide-react';
import { createPlaceholderCover } from '@/lib/bookUtils';

interface BookCardProps {
  book: BookType;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export function BookCard({ book, onRead, onDelete }: BookCardProps) {
  const coverUrl = book.coverUrl || createPlaceholderCover(book.title, book.author);

  const statusIcons = {
    reading: <Clock className="w-3 h-3" />,
    completed: <CheckCircle className="w-3 h-3" />,
    toread: <BookOpen className="w-3 h-3" />,
  };

  const statusLabels = {
    reading: 'En lecture',
    completed: 'Terminé',
    toread: 'À lire',
  };

  const statusColors = {
    reading: 'text-accent-primary bg-accent-primary/10',
    completed: 'text-green-400 bg-green-400/10',
    toread: 'text-text-secondary bg-text-secondary/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative bg-background-surface rounded-2xl overflow-hidden card-hover border border-border/50"
    >
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = createPlaceholderCover(book.title, book.author);
          }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2 justify-center">
        <button
          onClick={() => onRead(book.id)}
          className="flex items-center gap-2 px-4 py-2 gradient-bg rounded-xl text-white font-medium text-sm hover:shadow-glow transition-all active:scale-95"
        >
          <BookOpen className="w-4 h-4" />
          Lire
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="p-2 bg-background-surface/80 backdrop-blur rounded-xl text-red-400 hover:bg-red-500/20 transition-all active:scale-95"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-text-primary line-clamp-1 pr-2">{book.title}</h3>
          <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusColors[book.status]}`}>
            {statusIcons[book.status]}
            {statusLabels[book.status]}
          </span>
        </div>
        <p className="text-sm text-text-secondary mb-3">{book.author}</p>
        {book.progress > 0 && (
          <ProgressBar progress={book.progress} size="sm" />
        )}
      </div>
    </motion.div>
  );
}
