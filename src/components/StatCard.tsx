'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: number;
  gradient: string;
}

export function StatCard({ icon: Icon, label, value, trend, gradient }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative bg-background-surface rounded-2xl p-6 border border-border/50 overflow-hidden card-hover"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-10 blur-3xl rounded-full`} />
      
      <div className="relative">
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-3 rounded-xl ${gradient}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          {trend !== undefined && (
            <span className={`text-sm font-medium ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend >= 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
        
        <p className="text-3xl font-bold text-text-primary mb-1">{value}</p>
        <p className="text-sm text-text-secondary">{label}</p>
      </div>
    </motion.div>
  );
}
