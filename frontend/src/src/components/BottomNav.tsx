import React from 'react';
import { PageId } from '../types';

interface BottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentPage,
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const tabs = [
    { id: 'home' as PageId, label: 'Home', icon: 'home' },
    { id: 'symptoms' as PageId, label: 'Symptoms', icon: 'analytics' },
    { id: 'hormonal-guide' as PageId, label: 'Hormones', icon: 'water_drop' },
    { id: 'reproductive-guide' as PageId, label: 'Reproductive', icon: 'spa' },
    { id: 'faqs' as PageId, label: 'Library', icon: 'import_contacts' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 rounded-t-2xl bg-surface-bright/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(86,65,70,0.08)] border-t border-outline-variant/30 md:hidden">
      <div className="flex justify-around items-center h-16 w-full px-2 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center transition-all active:scale-95 duration-200 px-2 py-1 rounded-full ${
                isActive
                  ? 'bg-primary-container text-white px-3.5 shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {tab.icon}
              </span>
              <span className="font-label-sm text-[10px] tracking-tight mt-0.5 font-medium">
                {tab.label}
              </span>
            </button>
          );
        })}

        {/* Quick Specialist Floating button trigger */}
        <button
          onClick={onOpenSpecialistFinder}
          className="flex flex-col items-center justify-center text-primary hover:bg-primary-fixed/40 transition-all active:scale-95 duration-200 px-2 py-1 rounded-full"
          title="Find Doctor"
        >
          <span className="material-symbols-outlined text-[20px]">stethoscope</span>
          <span className="font-label-sm text-[10px] tracking-tight mt-0.5 font-medium">
            Specialist
          </span>
        </button>
      </div>
    </nav>
  );
};
