import React, { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { REQUIREMENTS } from '../../data/requirements.js';
import ReqBadge from '../ReqBadge.jsx';

export default function ModuleReqExplorer({ module, ids = null, defaultType = 'ALL' }) {
  const { isAr, activeReqId, traceRequirement } = useApp();
  const [typeFilter, setTypeFilter] = useState(defaultType);

  const baseList = ids
    ? REQUIREMENTS.filter((r) => ids.includes(r.id))
    : REQUIREMENTS.filter((r) => r.module === module);

  const visible =
    typeFilter === 'ALL' ? baseList : baseList.filter((r) => r.type === typeFilter);

  const counts = {
    ALL: baseList.length,
    FR: baseList.filter((r) => r.type === 'FR').length,
    NFR: baseList.filter((r) => r.type === 'NFR').length,
    DR: baseList.filter((r) => r.type === 'DR').length,
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      {/* Header + Filter Pills */}
      <div className="px-3.5 py-2.5 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-800">
          <MousePointerClick className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
          <span>
            {isAr
              ? 'جدول المتطلبات التفاعلي (اضغط لإبرازها بالهاتف)'
              : 'Interactive SRS Traceability (Click any row to trace in phone)'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {(['ALL', 'FR', 'NFR', 'DR']).map((t) => {
            if (t !== 'ALL' && counts[t] === 0) return null;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                  typeFilter === t
                    ? 'bg-[#886717] text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-[#886717]'
                }`}
              >
                {t} ({counts[t]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Requirements Rows */}
      <div className="max-h-[268px] svnu-scroll divide-y divide-gray-100">
        {visible.map((req) => {
          const isSelected = activeReqId === req.id;
          return (
            <div
              key={req.id}
              onClick={() => traceRequirement(req)}
              className={`px-3.5 py-2 flex items-start gap-2.5 cursor-pointer transition-colors ${
                isSelected ? 'bg-[#fefce8]' : 'hover:bg-gray-50'
              }`}
            >
              <div className="shrink-0 pt-0.5">
                <ReqBadge id={req.id} compact />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-gray-900 leading-snug">
                  {isAr ? req.titleAr : req.titleEn}
                </p>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {isAr ? req.descAr : req.descEn}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

