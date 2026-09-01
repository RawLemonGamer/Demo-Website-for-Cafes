import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, X, Sparkles, Check, RefreshCw, Layers, FileCode } from 'lucide-react';
import { CafeConfig, PitchPreset } from '../types';
import { pitchPresets } from '../config/cafe';

interface PitchCustomizerDrawerProps {
  currentConfig: CafeConfig;
  onUpdateConfig: (newConfig: CafeConfig) => void;
  onResetConfig: () => void;
}

export default function PitchCustomizerDrawer({
  currentConfig,
  onUpdateConfig,
  onResetConfig,
}: PitchCustomizerDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState('ember-and-oak');
  const [activeTab, setActiveTab] = useState<'presets' | 'live-edit' | 'developer-info'>('presets');

  const applyPreset = (preset: PitchPreset) => {
    setSelectedPresetId(preset.id);
    const merged: CafeConfig = {
      ...currentConfig,
      ...preset.config,
      brand: {
        ...currentConfig.brand,
        ...(preset.config.brand || {}),
      },
      contact: {
        ...currentConfig.contact,
        ...(preset.config.contact || {}),
        address: {
          ...currentConfig.contact.address,
          ...(preset.config.contact?.address || {}),
        },
      },
      imagery: {
        ...currentConfig.imagery,
        ...(preset.config.imagery || {}),
        hero: preset.heroImage || currentConfig.imagery.hero,
      },
    };
    onUpdateConfig(merged);
  };

  const handleFieldChange = (path: string, value: any) => {
    const updated = JSON.parse(JSON.stringify(currentConfig));
    const parts = path.split('.');
    let cur = updated;
    for (let i = 0; i < parts.length - 1; i++) {
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = value;
    onUpdateConfig(updated);
  };

  return (
    <>
      {/* Subtle floating sales pitch badge in bottom corner */}
      <div className="fixed bottom-6 right-6 z-[90]">
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={() => setIsOpen(true)}
            data-cursor="button"
            className="group flex items-center space-x-2 bg-[#181818]/95 hover:bg-[#8B5E3C] text-[#8B5E3C] hover:text-[#0C0C0C] border border-[#8B5E3C]/40 px-4 py-2.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="text-[10px] font-sans-clean font-semibold tracking-[0.2em] uppercase">
              PITCH CONTROL · REBRAND
            </span>
          </motion.button>
        )}
      </div>

      {/* Floating Drawer / Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            data-lenis-prevent="true"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[95] w-[calc(100vw-2rem)] sm:w-[92vw] max-w-md max-h-[82vh] flex flex-col bg-[#181818] border border-[#8B5E3C]/30 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-[#F5F2ED] overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 bg-[#121212] border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#8B5E3C]" />
                <span className="font-serif-luxury text-lg text-[#F5F2ED]">
                  Sales Pitch & Rebrand System
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-[#A39F99] hover:text-[#F5F2ED] hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tab navigation */}
            <div className="shrink-0 flex border-b border-white/10 text-xs font-sans-clean">
              <button
                onClick={() => setActiveTab('presets')}
                className={`flex-1 py-2.5 font-medium tracking-wider uppercase transition-colors ${
                  activeTab === 'presets'
                    ? 'text-[#8B5E3C] border-b-2 border-[#8B5E3C] bg-[#121212]'
                    : 'text-[#A39F99] hover:text-[#F5F2ED]'
                }`}
              >
                Presets
              </button>
              <button
                onClick={() => setActiveTab('live-edit')}
                className={`flex-1 py-2.5 font-medium tracking-wider uppercase transition-colors ${
                  activeTab === 'live-edit'
                    ? 'text-[#8B5E3C] border-b-2 border-[#8B5E3C] bg-[#121212]'
                    : 'text-[#A39F99] hover:text-[#F5F2ED]'
                }`}
              >
                Live Edit
              </button>
              <button
                onClick={() => setActiveTab('developer-info')}
                className={`flex-1 py-2.5 font-medium tracking-wider uppercase transition-colors ${
                  activeTab === 'developer-info'
                    ? 'text-[#8B5E3C] border-b-2 border-[#8B5E3C] bg-[#121212]'
                    : 'text-[#A39F99] hover:text-[#F5F2ED]'
                }`}
              >
                Config Doc
              </button>
            </div>

            {/* Content Area */}
            <div 
              data-lenis-prevent="true"
              className="flex-1 p-5 overflow-y-auto overscroll-contain touch-pan-y space-y-4 text-xs font-sans-clean"
            >
              {activeTab === 'presets' && (
                <div className="space-y-3">
                  <p className="text-[11px] text-[#A39F99] leading-relaxed">
                    Demonstrate to café owners how their brand seamlessly takes over the layout with zero code friction:
                  </p>

                  <div className="space-y-2.5 pt-1">
                    {pitchPresets.map((preset) => {
                      const isSelected = selectedPresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          onClick={() => applyPreset(preset)}
                          className={`w-full p-3 rounded-xl text-left border transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#8B5E3C]/15 border-[#8B5E3C]'
                              : 'bg-[#222222] border-white/5 hover:border-white/20'
                          }`}
                        >
                          <div>
                            <span className={`block font-serif-luxury text-base font-medium ${isSelected ? 'text-[#8B5E3C]' : 'text-[#F5F2ED]'}`}>
                              {preset.title}
                            </span>
                            <span className="block text-[10px] text-[#A39F99]">
                              {preset.city} · {preset.tagline}
                            </span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-[#8B5E3C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'live-edit' && (
                <div className="space-y-3.5">
                  <p className="text-[11px] text-[#A39F99]">
                    Modify any field below to watch the live site react in real-time:
                  </p>

                  <div className="space-y-2">
                    <label className="block text-[10px] tracking-widest uppercase text-[#8B5E3C]">
                      Café Name
                    </label>
                    <input
                      type="text"
                      value={currentConfig.brand.name}
                      onChange={(e) => handleFieldChange('brand.name', e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] tracking-widest uppercase text-[#8B5E3C]">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={currentConfig.brand.tagline}
                      onChange={(e) => handleFieldChange('brand.tagline', e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <label className="block text-[10px] tracking-widest uppercase text-[#8B5E3C]">
                        City
                      </label>
                      <input
                        type="text"
                        value={currentConfig.contact.address.city}
                        onChange={(e) => handleFieldChange('contact.address.city', e.target.value)}
                        className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] tracking-widest uppercase text-[#8B5E3C]">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={currentConfig.contact.phone}
                        onChange={(e) => handleFieldChange('contact.phone', e.target.value)}
                        className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] tracking-widest uppercase text-[#8B5E3C]">
                      Featured Dish Price
                    </label>
                    <input
                      type="text"
                      value={currentConfig.featuredDish.formattedPrice}
                      onChange={(e) => {
                        handleFieldChange('featuredDish.formattedPrice', e.target.value);
                      }}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'developer-info' && (
                <div className="space-y-3">
                  <div className="p-3 bg-[#222222] border border-white/10 rounded-lg space-y-2">
                    <div className="flex items-center space-x-2 text-[#8B5E3C]">
                      <FileCode className="w-4 h-4" />
                      <span className="font-mono font-semibold text-[11px]">/src/config/cafe.ts</span>
                    </div>
                    <p className="text-[11px] text-[#A39F99] leading-relaxed">
                      All brand copy, menus, images, timings, prices, and social handles are driven by this single configuration file. Edit it once and deploy for any client.
                    </p>
                  </div>

                  <div className="space-y-1.5 text-[10px] text-[#706B66]">
                    <p>• Zero hardcoded strings across components</p>
                    <p>• Clean TypeScript interfaces in <code className="text-[#A39F99]">/src/types.ts</code></p>
                    <p>• Automatic mobile-optimized responsive layouts</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer reset */}
            <div className="p-4 bg-[#121212] border-t border-white/10 flex items-center justify-between">
              <button
                onClick={onResetConfig}
                className="flex items-center space-x-1.5 text-[10px] text-[#A39F99] hover:text-[#F5F2ED] tracking-widest uppercase"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to Default</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 bg-[#8B5E3C] text-[#0C0C0C] rounded-full font-semibold text-[10px] tracking-widest uppercase"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
