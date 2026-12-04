import React, { useEffect, useMemo, useState } from 'react';
import { Printer, RotateCcw, CheckSquare, Square } from 'lucide-react';
import { checklistItems } from '../data/checklist';

export const ChecklistPage: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ceyizpusula-checklist-v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage error
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem('ceyizpusula-checklist-v1', JSON.stringify(checked));
    } catch {
      // Ignore storage error
    }
  }, [checked]);

  const groups = useMemo(() => {
    const map = new Map<string, typeof checklistItems>();
    for (const item of checklistItems) {
      const arr = map.get(item.group) ?? [];
      arr.push(item);
      map.set(item.group, arr);
    }
    return Array.from(map.entries());
  }, []);

  const doneCount = useMemo(
    () => checklistItems.filter((item) => Boolean(checked[item.id])).length,
    [checked]
  );
  const progressPct = Math.round((doneCount / checklistItems.length) * 100);

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Çeyiz Rehberi · Alışveriş Kontrol Listesi · Aralık 2026
        </div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Çeyiz Beyaz Eşya ve TV Kontrol Listesi
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Mağazaya gitmeden, mermer kestirmeden ve servis kurulumundan önce kritik adımları tek tek işaretleyin. İşaretleriniz tarayıcınızda saklanır ve dilerseniz yazdırabilirsiniz.
            </p>
          </div>

          <div className="flex items-center gap-2 no-print shrink-0">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Listeyi Yazdır / PDF
            </button>
            <button
              onClick={() => setChecked({})}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Temizle
            </button>
          </div>
        </div>
      </header>

      {/* Progress Bar Card */}
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 print-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Hazırlık İlerlemesi
          </span>
          <span className="text-sm font-mono font-bold tabular-nums text-blue-700 dark:text-blue-400">
            {doneCount} / {checklistItems.length} madde (%{progressPct})
          </span>
        </div>
        <div className="w-full h-3 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
          />
        </div>
      </div>

      {/* Grouped checklist items */}
      <div className="space-y-6">
        {groups.map(([groupName, items]) => {
          const groupDone = items.filter((i) => checked[i.id]).length;
          return (
            <section
              key={groupName}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden print-card"
            >
              <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-900/40">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {groupName}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {groupDone}/{items.length}
                </span>
              </div>

              <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {items.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={isDone}
                        className="w-full text-left px-5 py-4 flex items-start gap-3.5 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                      >
                        {isDone ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <div
                            className={`text-sm font-medium leading-snug ${
                              isDone
                                ? 'line-through text-slate-400 dark:text-slate-500'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {item.text}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {item.note}
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};
