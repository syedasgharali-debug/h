import { useState } from 'react';
import { CareInstructionTab } from '../data/candles';

interface CareTabsProps {
  tabs: CareInstructionTab[];
  surface?: 'white' | 'beige';
}

export function CareTabs({ tabs, surface = 'white' }: CareTabsProps) {
  const [activeId, setActiveId] = useState<CareInstructionTab['id']>(
    tabs[0]?.id ?? 'memory-ring'
  );

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  const containerBg = surface === 'white' ? 'bg-[#FFFFFF]' : 'bg-[#D8C3A5]';

  if (!activeTab) return null;

  return (
    <div className={`${containerBg} border border-[#171717]`}>
      {/* Tab Selector Bar with 44px touch targets */}
      <div
        role="tablist"
        aria-label="Candle care instructions"
        className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#171717] divide-y sm:divide-y-0 sm:divide-x divide-[#171717]"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-[44px] px-4 py-3 text-left text-xs font-medium tracking-[0.04em] cursor-pointer transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#064E3B] ${
                isSelected
                  ? 'bg-[#064E3B] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
              }`}
            >
              0{index + 1}. {tab.title}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div role="tabpanel" className="p-5 sm:p-6 bg-[#FFFFFF]">
        <p className="font-serif text-xl text-[#171717]">{activeTab.summary}</p>
        <ol className="mt-4 space-y-3">
          {activeTab.steps.map((step, idx) => (
            <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#171717]">
              <span className="text-xs font-semibold text-[#064E3B] tabular-nums pt-1 shrink-0">
                0{idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
