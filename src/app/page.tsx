'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/contexts/AppContext';
import { BookCard } from '@/components/BookCard';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

export default function HomePage() {
  const { books, updateBook, deleteBook } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  const recentBooks = books
    .filter((b) => b.lastReadAt)
    .sort((a, b) => (b.lastReadAt || 0) - (a.lastReadAt || 0))
    .slice(0, 4);

  const toReadBooks = books.filter((b) => b.status === 'toread').slice(0, 4);
  const readingBooks = books.filter((b) => b.status === 'reading');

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
        <div className="p-8 max-w-7xl mx-auto">
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative py-16 px-8 rounded-3xl overflow-hidden mb-12"
          >
            <div className="absolute inset-0 gradient-bg opacity-20" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-secondary/30 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-primary/30 blur-3xl rounded-full" />
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-background-surface/50 backdrop-blur rounded-full text-sm text-text-secondary mb-6"
              >
                <Sparkles className="w-4 h-4 text-accent-primary" />
                Expérience de lecture premium
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="gradient-text">Plongez</span> dans votre
                <br />
                bibliothèque
              </h1>

              <p className="text-xl text-text-secondary mb-8 max-w-xl">
                Découvrez une expérience de lecture immersive avec Lumina Reader.
                Vos livres ePub et PDF, sublimés.
              </p>

              <Link href="/library">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 gradient-bg px-8 py-4 rounded-2xl text-white font-semibold text-lg shadow-glow hover:shadow-glow-lg transition-shadow"
                >
                  <BookOpen className="w-5 h-5" />
                  Ouvrir un livre
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.section>

          {readingBooks.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text-primary">En cours de lecture</h2>
                <Link href="/library" className="text-accent-primary hover:underline text-sm">
                  Voir tout
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {readingBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onRead={(id) => (window.location.href = `/reader/${id}`)}
                    onDelete={deleteBook}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {recentBooks.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text-primary">Récemment lus</h2>
                <Link href="/library" className="text-accent-primary hover:underline text-sm">
                  Voir tout
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recentBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onRead={(id) => (window.location.href = `/reader/${id}`)}
                    onDelete={deleteBook}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {toReadBooks.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text-primary">À lire</h2>
                <Link href="/library" className="text-accent-primary hover:underline text-sm">
                  Voir tout
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {toReadBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onRead={(id) => (window.location.href = `/reader/${id}`)}
                    onDelete={deleteBook}
                  />
                ))}
              </div>
            </motion.section>
          )}

          {books.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-background-surface flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Votre bibliothèque est vide
              </h3>
              <p className="text-text-secondary mb-6">
                Importez vos premiers livres pour commencer à lire
              </p>
              <Link href="/upload">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="gradient-bg px-6 py-3 rounded-xl text-white font-medium"
                >
                  Importer des livres
                </motion.button>
              </Link>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
