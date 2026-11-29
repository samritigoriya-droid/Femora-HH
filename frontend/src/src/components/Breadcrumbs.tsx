import React from 'react';
import { PageId } from '../types';

interface BreadcrumbsProps {
  currentCategory?: string;
  currentPageTitle: string;
  onNavigate: (page: PageId) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  currentCategory = 'Guides',
  currentPageTitle,
  onNavigate,
}) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-6 flex-wrap">
      <button
        onClick={() => onNavigate('home')}
        className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer group"
      >
        <span className="material-symbols-outlined text-sm group-hover:scale-110 transition-transform">
          home
        </span>
        <span className="font-medium">Home</span>
      </button>

      <span className="material-symbols-outlined text-sm text-outline">chevron_right</span>

      <span className="text-outline font-medium">{currentCategory}</span>

      <span className="material-symbols-outlined text-sm text-outline">chevron_right</span>

      <span className="text-primary font-semibold truncate max-w-[200px] sm:max-w-none">
        {currentPageTitle}
      </span>
    </nav>
  );
};
