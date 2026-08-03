import React, { useState } from 'react';
import {
  X,
  FolderOpen,
  Plus,
  Trash2,
  Download,
  Upload,
  Calendar,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { SavedProject, UnitSystem, CurrencyCode } from '../types/estimator';

interface SavedJobsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedJobs: SavedProject[];
  currentJobName: string;
  onSaveCurrentAs: (customName: string) => void;
  onLoadJob: (job: SavedProject) => void;
  onDeleteJob: (id: string) => void;
  unit: UnitSystem;
  currency: CurrencyCode;
  showToast: (msg: string) => void;
}

export const SavedJobsModal: React.FC<SavedJobsModalProps> = ({
  isOpen,
  onClose,
  savedJobs,
  currentJobName,
  onSaveCurrentAs,
  onLoadJob,
  onDeleteJob,
  showToast,
}) => {
  const [newJobName, setNewJobName] = useState<string>(currentJobName || '');

  if (!isOpen) return null;

  const handleSaveCurrent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobName.trim()) return;
    onSaveCurrentAs(newJobName.trim());
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(savedJobs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `tyso_painting_estimates_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Saved estimates backup downloaded');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            parsed.forEach((job) => {
              if (job.rooms && job.tradeSettings) {
                onSaveCurrentAs(job.name || 'Imported Job');
              }
            });
            showToast('Jobs imported successfully');
          }
        } catch (err) {
          console.error('Import error', err);
          showToast('Failed to parse backup JSON');
        }
      };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-slate-800/90 px-6 py-4 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <FolderOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Saved Estimates & Jobs</h3>
              <p className="text-xs text-slate-400">
                Jobs save in your browser automatically so you can pick them up anytime on site.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
          {/* Save Current Job Box */}
          <form onSubmit={handleSaveCurrent} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <label className="block text-xs font-bold text-white">
              Save Current Estimate to Browser
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newJobName}
                onChange={(e) => setNewJobName(e.target.value)}
                placeholder="Enter job name (e.g. 14 Elmwood Repaint)"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </form>

          {/* Saved Jobs List */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
              <span>Saved Jobs Bank ({savedJobs.length})</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Backup JSON</span>
                </button>
                <span className="text-slate-600">|</span>
                <label className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJSON}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {savedJobs.length === 0 ? (
              <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-dashed border-slate-800 text-slate-500">
                No saved jobs yet. Name your current job above to save it in your browser storage.
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 flex flex-wrap items-center justify-between gap-3 transition"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="font-bold text-sm text-white truncate">{job.name}</div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          <span>{new Date(job.updatedAt).toLocaleDateString()}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Layers className="w-3 h-3 text-slate-500" />
                          <span>{job.rooms.length} Rooms · {job.elevations.length} Elevs</span>
                        </span>
                        <span className="text-amber-400 font-semibold uppercase text-[10px] bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/40">
                          {job.unit} · {job.currency}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onLoadJob(job);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/30 text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                      >
                        <span>Load</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteJob(job.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/50 transition cursor-pointer"
                        title="Delete saved estimate"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-800/80 px-6 py-3 flex justify-end border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
