import React, { useState } from 'react';
import { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSpecialistFinder,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'hormonal-guide', label: 'Hormonal Health', icon: 'water_drop' },
    { id: 'reproductive-guide', label: 'Reproductive Care', icon: 'spa' },
    { id: 'symptoms', label: 'Symptoms Explorer', icon: 'analytics' },
    { id: 'diagnosis', label: 'Diagnosis & Testing', icon: 'biotech' },
    { id: 'treatment', label: 'Treatments', icon: 'healing' },
    { id: 'faqs', label: 'FAQs & Library', icon: 'import_contacts' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm shadow-on-surface-variant/5 border-b border-outline-variant/30 transition-all">
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 w-full max-w-7xl mx-auto">
          {/* Left: Mobile hamburger & Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-primary hover:opacity-90 transition-opacity active:scale-95 duration-150 p-2 -ml-2 rounded-full hover:bg-surface-container"
              aria-label="Toggle navigation menu"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-left group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-container flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-lg">vital_signs</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md font-semibold text-primary leading-none tracking-tight">
                  Femora
                </span>
                <span className="text-[10px] text-outline font-medium tracking-wider uppercase -mt-0.5">
                  Serene Health
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-fixed/60 text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container"
              title="Search Health Hub"
              aria-label="Search"
            >
              <span className="material-symbols-outlined text-xl">search</span>
            </button>

            <button
              onClick={onOpenSpecialistFinder}
              className="text-primary hover:opacity-90 transition-all active:scale-95 duration-150 font-label-md text-label-md bg-primary-fixed/50 hover:bg-primary-fixed border border-primary-fixed-dim/40 px-3.5 py-1.5 rounded-full hidden sm:inline-flex items-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">stethoscope</span>
              Find a Specialist
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed top-16 left-0 bottom-0 w-5/6 max-w-sm bg-surface-bright shadow-elevated border-r border-outline-variant/30 flex flex-col p-5 overflow-y-auto animate-in slide-in-from-left duration-200">
            <div className="mb-4 pb-3 border-b border-outline-variant/30">
              <span className="text-xs font-semibold uppercase tracking-wider text-outline">
                Navigation & Guides
              </span>
            </div>

            <div className="space-y-1.5 flex-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-container text-white shadow-sm'
                        : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-outline-variant/30 space-y-2 mt-4">
              <button
                onClick={() => {
                  onOpenSpecialistFinder();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-primary-container text-white py-2.5 px-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 shadow-md hover:bg-primary"
              >
                <span className="material-symbols-outlined text-lg">medical_services</span>
                Book with a Specialist
              </button>
              <p className="text-[11px] text-outline text-center">
                Empathetic, clinically verified care.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
