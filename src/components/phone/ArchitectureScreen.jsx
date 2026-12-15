import React, { useState } from 'react';
import { Layers, CheckCircle2, Clock, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { MVP_SCREENS } from '../../data/i18n.js';

export default function ArchitectureScreen() {
  const { isAr, setFreePlay, setPhoneScreen, showToast } = useApp();
  const [filter, setFilter] = useState('all'); // all | mvp | future

  const filtered = MVP_SCREENS.filter((s) => {
    if (filter === 'mvp') return s.mvp;
    if (filter === 'future') return !s.mvp;
    return true;
  });

  const openScreen = (item) => {
    if (!item.mvp) {
      showToast(
        `${item.en} is intentionally excluded from MVP (Future Scope).`,
        `${item.ar} مؤجلة للمراحل المستقبلية خارج نطاق الـ MVP.`,
        'dark'
      );
      return;
    }
    setFreePlay(true);
    setPhoneScreen(item.screen);
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Dark SVNU Subheader */}
      <div className="svnu-hero-subtle text-white px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[#d6ae47]/20 text-[#d6ae47] flex items-center justify-center">
            <Layers className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-bold">
              {isAr ? 'هيكل الـ MVP (12 شاشة من أصل 18)' : 'MVP Architecture (12 of 18 Screens)'}
            </h2>
            <p className="text-[10px] text-gray-300">
              {isAr ? 'اضغط على أي شاشة MVP لتجربتها مباشرة' : 'Tap any MVP screen to open it live'}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-3 py-2 flex gap-1.5">
        {[
          { id: 'all', en: 'All (16)', ar: 'الكل (16)' },
          { id: 'mvp', en: 'MVP Core (12)', ar: 'الأساسية (12)' },
          { id: 'future', en: 'Future (4)', ar: 'مستقبلي (4)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold transition-colors ${
              filter === tab.id
                ? 'bg-[#886717] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isAr ? tab.ar : tab.en}
          </button>
        ))}
      </div>

      {/* Interactive Screen List */}
      <div className="p-3 space-y-1.5 flex-1">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openScreen(item)}
            className={`w-full rounded-xl p-2 border flex items-center justify-between text-start transition-all ${
              item.mvp
                ? 'bg-white border-gray-200 hover:border-[#886717] shadow-sm'
                : 'bg-gray-100/80 border-dashed border-gray-300 opacity-75 hover:opacity-100'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`h-6 w-6 shrink-0 rounded-md flex items-center justify-center text-[10px] font-bold ${
                  item.mvp
                    ? 'bg-[#886717]/10 text-[#886717]'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {item.mvp ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-gray-900 truncate">
                  {isAr ? item.ar : item.en}
                </p>
                <p className="text-[9px] text-gray-500">
                  {item.group.toUpperCase()}
                  {item.merged
                    ? isAr
                      ? ' • شاشة مدمجة في الـ MVP'
                      : ' • Merged 2→1 in MVP'
                    : ''}
                </p>
              </div>
            </div>
            {item.mvp ? (
              <ArrowUpRight className="w-3.5 h-3.5 text-[#886717] shrink-0" aria-hidden="true" />
            ) : (
              <span className="text-[9px] font-bold text-gray-500 px-1.5 py-0.5 rounded bg-gray-200">
                {isAr ? 'مؤجل' : 'Future'}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

