import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { getReqById } from '../data/requirements.js';

export default function ReqBadge({ id, showTitle = false, compact = false, onDark = false, className = '' }) {
  const { isAr, activeReqId, traceRequirement } = useApp();
  const req = getReqById(id);
  if (!req) return null;

  const isActive = activeReqId === req.id;

  const palette = onDark
    ? {
        FR: isActive
          ? 'bg-[#d6ae47] text-[#1f2933] border-[#d6ae47] shadow-sm'
          : 'bg-[#d6ae47]/15 text-[#f3d98b] border-[#d6ae47]/45 hover:bg-[#d6ae47] hover:text-[#1f2933]',
        NFR: isActive
          ? 'bg-white text-[#1a1a1a] border-white shadow-sm'
          : 'bg-white/10 text-gray-100 border-white/25 hover:bg-white hover:text-[#1a1a1a]',
        DR: isActive
          ? 'bg-[#d6ae47] text-[#1f2933] border-[#d6ae47] shadow-sm'
          : 'bg-amber-400/15 text-amber-200 border-amber-400/45 hover:bg-amber-400 hover:text-[#1f2933]',
        FUTURE: 'bg-white/10 text-gray-200 border-white/25',
      }
    : {
        FR: isActive
          ? 'bg-[#886717] text-white border-[#886717] shadow-sm'
          : 'bg-[#886717]/10 text-[#886717] border-[#886717]/30 hover:bg-[#886717] hover:text-white',
        NFR: isActive
          ? 'bg-[#1a1a1a] text-[#d6ae47] border-[#b8860b] shadow-sm'
          : 'bg-[#1f2937]/10 text-[#1f2937] border-[#1f2937]/25 hover:bg-[#1a1a1a] hover:text-[#d6ae47]',
        DR: isActive
          ? 'bg-[#b8860b] text-white border-[#b8860b] shadow-sm'
          : 'bg-amber-50 text-[#755811] border-[#b8860b]/40 hover:bg-[#b8860b] hover:text-white',
        FUTURE: isActive
          ? 'bg-slate-700 text-white border-slate-700'
          : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-700 hover:text-white',
      };

  return (
    <button
      type="button"
      onClick={() => traceRequirement(req)}
      aria-pressed={isActive}
      className={`inline-flex items-center gap-1.5 rounded-md border font-semibold transition-all duration-150 ${
        compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-xs'
      } ${palette[req.type] || palette.FR} ${className}`}
    >
      <span className="font-mono tracking-tight" dir="ltr">
        {req.id}
      </span>
      {showTitle && (
        <span className="font-cairo font-medium truncate max-w-[160px]">
          • {isAr ? req.titleAr : req.titleEn}
        </span>
      )}
    </button>
  );
}

