import React, { useRef } from 'react';
import { X, Smartphone, Monitor, FilePlus2, Download, Upload } from 'lucide-react';
import { StudioDocument } from '../types/studio';
import {
  createBlankDocument,
  createLandingTemplateDocument,
  createLumenFinanceDocument,
} from '../data/presets';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDoc: StudioDocument;
  onLoadDocument: (doc: StudioDocument) => void;
}

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  currentDoc,
  onLoadDocument,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(currentDoc, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDoc.name.toLowerCase().replace(/\s+/g, '-')}.forma.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as StudioDocument;
        if (parsed && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
          onLoadDocument(parsed);
          onClose();
        }
      } catch {
        // Ignore invalid JSON files
      }
    };
    reader.readAsText(file);
  };

  const kits = [
    {
      id: 'lumen',
      title: 'Lumen Finance UI Kit',
      subtitle: '3 mobile prototype screens + 2 web console frames',
      icon: Smartphone,
      create: createLumenFinanceDocument,
    },
    {
      id: 'landing',
      title: 'Editorial SaaS Website',
      subtitle: '2 connected desktop frames with pricing flow',
      icon: Monitor,
      create: createLandingTemplateDocument,
    },
    {
      id: 'blank',
      title: 'Blank Studio Canvas',
      subtitle: 'Clean 1200 × 760 desktop artboard ready for wireframing',
      icon: FilePlus2,
      create: createBlankDocument,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden text-zinc-900 dark:text-zinc-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h2 className="text-base font-semibold">Templates & File Portability</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Start from a multi-screen interactive kit or export your workspace JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          {kits.map((kit) => {
            const Icon = kit.icon;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => {
                  onLoadDocument(kit.create());
                  onClose();
                }}
                className="w-full flex items-center gap-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 text-left transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold">{kit.title}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {kit.subtitle}
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400 shrink-0">
                  Load
                </span>
              </button>
            );
          })}
        </div>

        <div className="px-5 py-3.5 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.forma.json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            Import .forma.json
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:opacity-90 transition-opacity"
          >
            <Download className="w-3.5 h-3.5" />
            Save Backup JSON
          </button>
        </div>
      </div>
    </div>
  );
};
