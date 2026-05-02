'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, TrendingUp, Award, Calendar, BookCheck } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { StatCard } from '@/components/StatCard';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { ProgressBar } from '@/components/ProgressBar';

export default function DashboardPage() {
  const { books, stats } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  const completedBooks = books.filter((b) => b.status === 'completed');
  const readingBooks = books.filter((b) => b.status === 'reading');
  const avgProgress =
    books.length > 0
      ? Math.round(books.reduce((acc, b) => acc + b.progress, 0) / books.length)
      : 0;

  const weeklyData = [65, 45, 80, 55, 70, 90, 60];
  const maxVal = Math.max(...weeklyData);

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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-text-primary mb-2">Tableau de bord</h1>
            <p className="text-text-secondary">Suivez votre progression de lecture</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <StatCard
              icon={BookOpen}
              label="Livres en cours"
              value={readingBooks.length}
              gradient="gradient-bg"
            />
            <StatCard
              icon={BookCheck}
              label="Livres terminés"
              value={completedBooks.length}
              gradient="bg-gradient-to-br from-green-500 to-emerald-600"
            />
            <StatCard
              icon={Clock}
              label="Progression moyenne"
              value={`${avgProgress}%`}
              gradient="bg-gradient-to-br from-blue-500 to-cyan-600"
            />
            <StatCard
              icon={Award}
              label="Série actuelle"
              value={`${stats.streak} jours`}
              gradient="bg-gradient-to-br from-orange-500 to-amber-600"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-background-surface rounded-2xl p-6 border border-border/50"
            >
              <h2 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent-primary" />
                Activité cette semaine
              </h2>
              <div className="flex items-end justify-between h-40 gap-2">
                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, index) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(weeklyData[index] / maxVal) * 100}%` }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                      className="w-full gradient-bg rounded-t-lg opacity-80"
                      style={{ minHeight: '4px' }}
                    />
                    <span className="text-xs text-text-secondary">{day}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-background-surface rounded-2xl p-6 border border-border/50"
            >
              <h2 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent-primary" />
                Objectif mensuel
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text-secondary">Livres ce mois</span>
                    <span className="text-text-primary font-medium">
                      {completedBooks.length} / 4
                    </span>
                  </div>
                  <ProgressBar progress={(completedBooks.length / 4) * 100} size="lg" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text-secondary">Pages lues</span>
                    <span className="text-text-primary font-medium">
                      {stats.pagesThisWeek} / 500
                    </span>
                  </div>
                  <ProgressBar progress={(stats.pagesThisWeek / 500) * 100} size="lg" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text-secondary">Temps de lecture</span>
                    <span className="text-text-primary font-medium">
                      {Math.round(stats.totalTimeReading / 60)} min / 300 min
                    </span>
                  </div>
                  <ProgressBar progress={(stats.totalTimeReading / 300 / 60) * 100} size="lg" />
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-background-surface rounded-2xl p-6 border border-border/50"
          >
            <h2 className="text-xl font-bold text-text-primary mb-6">En cours de lecture</h2>
            {readingBooks.length > 0 ? (
              <div className="space-y-4">
                {readingBooks.slice(0, 5).map((book) => (
                  <div
                    key={book.id}
                    className="flex items-center gap-4 p-4 bg-background-secondary rounded-xl"
                  >
                    <div className="w-12 h-16 bg-background-surface rounded-lg flex items-center justify-center text-xs text-text-secondary font-medium">
                      {book.title.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-text-primary truncate">{book.title}</h3>
                      <p className="text-sm text-text-secondary">{book.author}</p>
                    </div>
                    <div className="w-32">
                      <ProgressBar progress={book.progress} size="sm" showLabel />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-text-secondary">
                Aucun livre en cours de lecture
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
