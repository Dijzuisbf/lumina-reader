'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Type, Sun, Moon, Coffee, RotateCcw, Download, Upload, Trash2 } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { FONT_FAMILIES, THEMES } from '@/lib/constants';
import { exportLibrary, importLibrary, resetAll } from '@/lib/storage';

export function SettingsPanel() {
  const { settings, updateSettings } = useApp();

  const handleExport = () => {
    const data = exportLibrary();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumina-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target?.result as string;
        importLibrary(data);
        window.location.reload();
      };
      reader.readAsText(file);
    }
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ?')) {
      resetAll();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
          <Type className="w-5 h-5 text-accent-primary" />
          Apparence
        </h2>
        
        <div className="bg-background-surface rounded-2xl p-6 space-y-6 border border-border/50">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">
              Thème de lecture
            </label>
            <div className="flex gap-3">
              {(['dark', 'light', 'sepia'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => updateSettings({ theme })}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                    settings.theme === theme
                      ? 'border-accent-primary bg-accent-primary/10'
                      : 'border-border hover:border-text-secondary/50'
                  }`}
                >
                  <div
                    className="w-full h-12 rounded-lg mb-2"
                    style={{ backgroundColor: THEMES[theme].background }}
                  />
                  <span className="text-sm capitalize text-text-primary">{theme}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">
              Taille de police : {settings.fontSize}px
            </label>
            <input
              type="range"
              min="14"
              max="24"
              value={settings.fontSize}
              onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
              className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer accent-accent-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">
              Interligne : {settings.lineHeight}
            </label>
            <input
              type="range"
              min="1.2"
              max="2.4"
              step="0.1"
              value={settings.lineHeight}
              onChange={(e) => updateSettings({ lineHeight: Number(e.target.value) })}
              className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer accent-accent-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">
              Police
            </label>
            <div className="grid grid-cols-3 gap-2">
              {FONT_FAMILIES.map((font) => (
                <button
                  key={font}
                  onClick={() => updateSettings({ fontFamily: font })}
                  className={`p-3 rounded-xl border transition-all ${
                    settings.fontFamily === font
                      ? 'border-accent-primary bg-accent-primary/10 text-text-primary'
                      : 'border-border text-text-secondary hover:border-text-secondary/50'
                  }`}
                  style={{ fontFamily: font }}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-accent-primary" />
          Données
        </h2>
        
        <div className="bg-background-surface rounded-2xl p-6 space-y-4 border border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-primary font-medium">Exporter la bibliothèque</p>
              <p className="text-sm text-text-secondary">Sauvegardez vos livres et préférences</p>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 gradient-bg rounded-xl text-white font-medium hover:shadow-glow transition-shadow"
            >
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-primary font-medium">Importer une bibliothèque</p>
              <p className="text-sm text-text-secondary">Restaurez une sauvegarde</p>
            </div>
            <label className="flex items-center gap-2 px-4 py-2 bg-background-secondary rounded-xl text-white font-medium cursor-pointer hover:bg-background-surface transition-colors">
              <Upload className="w-4 h-4" />
              Importer
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-border">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-xl font-medium hover:bg-red-500/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Réinitialiser toutes les données
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
