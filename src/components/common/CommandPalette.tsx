import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FileDown,
  Mail,
  ArrowRight,
  Check,
  Layers,
  FolderGit2,
  Cpu,
  Briefcase,
  Award,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { cinematicSound } from '../../utils/cinematicSound';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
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

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          handleClose();
        }
      } else if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const jumpTo = useCallback(
    (selector: string) => {
      cinematicSound.playMechanicalClick();
      handleClose();
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [handleClose]
  );

  const commands = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: 'nav-services',
        group: 'Navigation',
        label: 'Page 02 — Engineering Disciplines',
        hint: '#services',
        icon: <Layers className="w-4 h-4" />,
        action: () => jumpTo('#services'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Page 03 — Featured Projects',
        hint: '#projects',
        icon: <FolderGit2 className="w-4 h-4" />,
        action: () => jumpTo('#projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Page 04 — Technical Skills',
        hint: '#skills',
        icon: <Cpu className="w-4 h-4" />,
        action: () => jumpTo('#skills'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Page 05 — Experience & Education',
        hint: '#experience',
        icon: <Briefcase className="w-4 h-4" />,
        action: () => jumpTo('#experience'),
      },
      {
        id: 'nav-certifications',
        group: 'Navigation',
        label: 'Page 06 — Awards & Certifications',
        hint: '#certifications',
        icon: <Award className="w-4 h-4" />,
        action: () => jumpTo('#certifications'),
      },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'View & Download Official Resume',
        hint: 'PDF',
        icon: <FileDown className="w-4 h-4" />,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-terminal',
        group: 'Actions',
        label: 'Launch Interactive CLI Terminal',
        hint: 'CLI',
        icon: <Terminal className="w-4 h-4" />,
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: `Copy Email (${PORTFOLIO_DATA.identity.email})`,
        hint: copied ? 'Copied!' : 'Clipboard',
        icon: copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />,
        action: () => {
          navigator.clipboard?.writeText(PORTFOLIO_DATA.identity.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        },
      },
    ];

    const projectItems: CommandItem[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `${p.number} · ${p.name} — ${p.subtitle}`,
      hint: p.category,
      icon: <FolderGit2 className="w-4 h-4" />,
      action: () => jumpTo('#projects'),
    }));

    return [...base, ...projectItems];
  }, [copied, jumpTo, onClose, onOpenResume, onOpenTerminal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-xl rounded-2xl bg-[#0A0A0A] border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden z-10 text-white"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to page, project, resume, or action..."
                className="w-full bg-transparent text-sm font-mono text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-white hover:text-black transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-zinc-400 group-hover:text-black shrink-0">
                        {item.icon}
                      </span>
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 group-hover:text-zinc-700">
                        {item.hint}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#050505] flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>THREAD NAVIGATION // MONOCHROME</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
