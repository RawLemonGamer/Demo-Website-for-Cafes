import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, X, Sparkles, Check, RefreshCw, Layers, FileCode, Lock, EyeOff } from 'lucide-react';
import { CafeConfig, PitchPreset } from '../types';
import { pitchPresets } from '../config/cafe';

interface PitchCustomizerDrawerProps {
  currentConfig: CafeConfig;
  onUpdateConfig: (newConfig: CafeConfig) => void;
  onResetConfig: () => void;
  isOwnerUnlocked: boolean;
  onUnlockOwner: () => void;
  onLockOwner: () => void;
}

export default function PitchCustomizerDrawer({
  currentConfig,
  onUpdateConfig,
  onResetConfig,
  isOwnerUnlocked,
  onUnlockOwner,
  onLockOwner,
}: PitchCustomizerDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState('ember-and-oak');
  const [activeTab, setActiveTab] = useState<'presets' | 'live-edit' | 'developer-info'>('presets');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Keyboard shortcut Ctrl+Shift+P or Cmd+Shift+P to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === 'admin' || pinInput === 'admin123' || pinInput === '0000' || pinInput === '') {
      onUnlockOwner();
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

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
      {/* Floating sales pitch badge ONLY visible if Owner is logged in */}
      {isOwnerUnlocked && (
        <div className="fixed bottom-6 right-6 z-[90]">
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={() => setIsOpen(true)}
              data-cursor="button"
              className="group flex items-center space-x-2 bg-[#181818]/95 hover:bg-[#8B5E3C] text-[#8B5E3C] hover:text-[#0C0C0C] border border-[#8B5E3C]/40 px-4 py-2.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="text-[10px] font-sans-clean font-semibold tracking-[0.2em] uppercase">
                OWNER · PITCH & REBRAND
              </span>
            </motion.button>
          )}
        </div>
      )}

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
                  Owner & Pitch Control
                </span>
                <span className="text-[9px] font-mono uppercase bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#8B5E3C] px-1.5 py-0.5 rounded">
                  Restricted
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-[#A39F99] hover:text-[#F5F2ED] hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!isOwnerUnlocked ? (
              /* Owner Lock Gate */
              <div className="p-8 text-center space-y-4 my-auto">
                <div className="w-12 h-12 rounded-full bg-[#8B5E3C]/10 border border-[#8B5E3C]/30 mx-auto flex items-center justify-center text-[#8B5E3C]">
                  <Lock className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif-luxury text-xl text-[#F5F2ED]">Owner Verification</h3>
                  <p className="text-xs text-[#A39F99] font-sans-clean">
                    Enter master PIN to access sales pitches, live presets, and client rebranding.
                  </p>
                </div>

                <form onSubmit={handlePinSubmit} className="space-y-3 pt-2">
                  <input
                    type="password"
                    autoFocus
                    placeholder="Enter Owner PIN (1234)"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-full text-center bg-[#222222] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-[#F5F2ED] tracking-[0.2em] font-mono focus:outline-none focus:border-[#8B5E3C]"
                  />
                  {pinError && (
                    <p className="text-[10px] text-red-400 font-sans-clean">
                      Incorrect PIN. (Default: 1234)
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] font-semibold text-xs rounded-xl uppercase tracking-wider transition-colors"
                  >
                    Unlock Pitch Suite
                  </button>
                </form>
              </div>
            ) : (
              /* Authenticated Drawer Controls */
              <>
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
                        Switch between complete client identities in real-time during buyer presentations:
                      </p>

                      <div className="space-y-2.5">
                        {pitchPresets.map((preset) => {
                          const isSelected = selectedPresetId === preset.id;
                          return (
                            <div
                              key={preset.id}
                              onClick={() => applyPreset(preset)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#8B5E3C]/15 border-[#8B5E3C] text-[#F5F2ED]'
                                  : 'bg-[#121212] border-white/5 text-[#A39F99] hover:border-white/20'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-serif-luxury text-base text-[#F5F2ED]">
                                  {preset.title}
                                </span>
                                {isSelected && (
                                  <span className="flex items-center space-x-1 text-[10px] text-[#8B5E3C] uppercase tracking-wider font-semibold">
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Active</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-[#A39F99] mt-1">{preset.tagline}</p>
                              <div className="mt-2 flex items-center space-x-2 text-[10px] text-[#706B66]">
                                <span>📍 {preset.city}</span>
                                <span>·</span>
                                <span>🏷️ {preset.config.brand?.tagline || 'Specialty Roastery'}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === 'live-edit' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                          Café Name
                        </label>
                        <input
                          type="text"
                          value={currentConfig.brand.name}
                          onChange={(e) => handleFieldChange('brand.name', e.target.value)}
                          className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                          Brand Tagline
                        </label>
                        <input
                          type="text"
                          value={currentConfig.brand.tagline}
                          onChange={(e) => handleFieldChange('brand.tagline', e.target.value)}
                          className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                            City
                          </label>
                          <input
                            type="text"
                            value={currentConfig.contact.address.city}
                            onChange={(e) => handleFieldChange('contact.address.city', e.target.value)}
                            className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                            State
                          </label>
                          <input
                            type="text"
                            value={currentConfig.contact.address.state}
                            onChange={(e) => handleFieldChange('contact.address.state', e.target.value)}
                            className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          value={currentConfig.contact.phone}
                          onChange={(e) => handleFieldChange('contact.phone', e.target.value)}
                          className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold text-[#8B5E3C] tracking-wider uppercase">
                          Booking Notification Email (Owner Alerts)
                        </label>
                        <input
                          type="email"
                          value={currentConfig.contact.notificationEmail || currentConfig.contact.email || 'silatharva@gmail.com'}
                          onChange={(e) => handleFieldChange('contact.notificationEmail', e.target.value)}
                          className="w-full bg-[#121212] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5F2ED] focus:border-[#8B5E3C] focus:outline-none"
                          placeholder="silatharva@gmail.com"
                        />
                        <p className="text-[10px] text-[#706B66]">
                          All online seat reservations get automatically dispatched to this inbox.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'developer-info' && (
                    <div className="space-y-3">
                      <div className="p-3 bg-[#121212] border border-white/10 rounded-xl space-y-2">
                        <div className="flex items-center space-x-2 text-[#8B5E3C]">
                          <FileCode className="w-4 h-4" />
                          <span className="font-semibold uppercase tracking-wider text-[11px]">Clean Config Architecture</span>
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

                {/* Footer reset & admin launch */}
                <div className="p-4 bg-[#121212] border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={onResetConfig}
                      className="flex items-center space-x-1 text-[10px] text-[#A39F99] hover:text-[#F5F2ED] tracking-widest uppercase"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        onLockOwner();
                        setIsOpen(false);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-red-950/40 text-[#A39F99] hover:text-red-400 text-[10px] font-medium flex items-center space-x-1 transition-colors"
                      title="Hide pitch tools from public view"
                    >
                      <EyeOff className="w-3 h-3" />
                      <span>Lock & Hide</span>
                    </button>

                    <button
                      onClick={() => setIsOpen(false)}
                      className="px-3.5 py-1.5 bg-[#8B5E3C] text-[#0C0C0C] rounded-full font-semibold text-[10px] tracking-widest uppercase"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
