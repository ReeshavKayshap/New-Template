import React from "react";
import { X, CheckCircle2 } from "lucide-react";

interface ModalProps {
  activeModal: string | null;
  onClose: () => void;
}

export default function Modal({ activeModal, onClose }: ModalProps) {
  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-md w-full rounded-3xl bg-white p-6 border border-blue-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
            <h4 className="font-editorial text-2xl font-bold text-slate-900">
              {activeModal}
            </h4>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Slate AI handles all customer communications across phone calls, emails,
          and live chat 24/7. Explore the interactive dashboard below to review
          live call transcripts and email resolutions.
        </p>
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold shadow-md"
        >
          Back to Live Hub
        </button>
      </div>
    </div>
  );
}

