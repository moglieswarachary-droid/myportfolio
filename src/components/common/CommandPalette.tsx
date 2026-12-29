import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  Terminal,
  FileDown,
  Mail,
  Volume2,
  VolumeX,
  Check,
  Compass,
  FolderGit2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { cinematicSound } from '../../utils/cinematicSound';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenTerminal,
  onOpenResume,
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [isMuted, setIsMuted] = useState(cinematicSound.getIsMuted());

  useEffect(() => {
    const unsub = cinematicSound.subscribe((_playing, muted) => setIsMuted(muted));
    return () => {
      unsub();
    };
  }, []);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, handleClose]);

  const jumpTo = useCallback(
    (id: string) => {
      handleClose();
      setTimeout(() => {
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    },
    [handleClose]
  );

  const items: PaletteItem[] = useMemo(
    () => [
      { id: 'nav-hero', group: 'Navigation', label: '01 / Overview (Hero)', hint: 'Top', action: () => jumpTo('top') },
      { id: 'nav-services', group: 'Navigation', label: '02 / Engineering Disciplines', hint: '#services', action: () => jumpTo('services') },
      { id: 'nav-projects', group: 'Navigation', label: '03 / Featured Projects', hint: '#projects', action: () => jumpTo('projects') },
      { id: 'nav-skills', group: 'Navigation', label: '04 / Technical Skills Matrix', hint: '#skills', action: () => jumpTo('skills') },
      { id: 'nav-exp', group: 'Navigation', label: '05 / Experience', hint: '#experience', action: () => jumpTo('experience') },
      { id: 'nav-edu', group: 'Navigation', label: '06 / Education', hint: '#education', action: () => jumpTo('education') },
      { id: 'nav-cert', group: 'Navigation', label: '07 / Honors & Certifications', hint: '#certifications', action: () => jumpTo('certifications') },
      ...PORTFOLIO_DATA.projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects' as const,
        label: `${p.number} / ${p.name} — ${p.subtitle}`,
        hint: p.category,
        action: () => jumpTo(`project-${p.id}`),
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View & Download Resume PDF',
        hint: 'Modal',
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Launch Interactive CLI Terminal',
        hint: 'Shell',
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Copied Email to Clipboard!' : `Copy Email (${PORTFOLIO_DATA.identity.email})`,
        hint: 'Clipboard',
        action: () => {
          navigator.clipboard?.writeText(PORTFOLIO_DATA.identity.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: isMuted ? 'Enable Ambient Audio & Tactile SFX' : 'Mute Ambient Audio & SFX',
        hint: isMuted ? 'Muted' : 'Active',
        action: () => {
          cinematicSound.toggleMute();
        },
      },
    ],
    [copied, isMuted, handleClose, jumpTo, onOpenResume, onOpenTerminal]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups: Array<'Navigation' | 'Projects' | 'Actions'> = ['Actions', 'Navigation', 'Projects'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#0F1117]/95 border border-amber-500/30 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-amber-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent text-sm font-mono text-white placeholder:text-[#646973] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="p-1 rounded-lg text-[#8B949E] hover:text-white hover:bg-white/[0.06]"
                aria-label="Close Command Palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs font-mono text-[#646973]">
                  No matching commands or sections.
                </p>
              ) : (
                groups.map((grp) => {
                  const grpItems = filtered.filter((i) => i.group === grp);
                  if (grpItems.length === 0) return null;
                  return (
                    <div key={grp} className="space-y-1">
                      <div className="px-2.5 text-[10px] font-mono uppercase tracking-widest text-amber-400/80">
                        {grp}
                      </div>
                      {grpItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            cinematicSound.playMechanicalClick();
                            item.action();
                          }}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-mono text-[#D7E2EA] hover:bg-amber-500/10 hover:text-white border border-transparent hover:border-amber-500/25 transition-all group"
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            {item.group === 'Navigation' && <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                            {item.group === 'Projects' && <FolderGit2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                            {item.id === 'act-resume' && <FileDown className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                            {item.id === 'act-terminal' && <Terminal className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                            {item.id === 'act-email' &&
                              (copied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              ) : (
                                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              ))}
                            {item.id === 'act-sound' &&
                              (isMuted ? (
                                <VolumeX className="w-3.5 h-3.5 text-[#8B949E] shrink-0" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              ))}
                            <span className="truncate">{item.label}</span>
                          </span>

                          <span className="flex items-center gap-1.5 text-[10px] text-[#646973] group-hover:text-amber-300 shrink-0">
                            <span>{item.hint}</span>
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </button>
                      ))}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-4 py-2.5 border-t border-white/[0.06] bg-[#0A0C10] flex items-center justify-between text-[10px] font-mono text-[#646973]">
              <span>Quick Navigator &amp; Actions</span>
              <span>ESC to close &bull; Ctrl/Cmd + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
