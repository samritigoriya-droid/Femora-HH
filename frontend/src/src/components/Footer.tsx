import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSpecialistFinder }) => {
  return (
    <footer className="w-full py-12 bg-surface-container-low mt-16 border-t border-outline-variant/30">
      <div className="flex flex-col items-center text-center px-4 sm:px-6 space-y-6 max-w-4xl mx-auto">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-container flex items-center justify-center text-white shadow-sm">
            <span className="material-symbols-outlined text-lg">vital_signs</span>
          </div>
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Femora <span className="text-primary text-sm font-normal">Serene Health</span>
          </span>
        </div>

        {/* Medical Disclaimer Banner */}
        <div className="bg-error-container/35 text-on-error-container p-4 rounded-xl w-full text-left text-sm border border-error-container/50 shadow-sm leading-relaxed">
          <div className="flex items-start gap-2.5">
            <span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">
              health_and_safety
            </span>
            <div>
              <strong className="font-semibold block mb-0.5">Medical Disclaimer:</strong>
              The information provided by Femora is compiled by medical researchers and clinicians for educational and informational purposes only. It is not intended as a substitute for individualized clinical diagnosis or medical treatment. Always consult a qualified healthcare provider regarding any questions or medical conditions. For acute medical emergencies, call 911 or your local emergency services immediately.
            </div>
          </div>
        </div>

        {/* Quick Hub Navigation */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-sm font-medium">
          <button
            onClick={() => onNavigate('home')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('hormonal-guide')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Hormonal Health
          </button>
          <button
            onClick={() => onNavigate('reproductive-guide')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Reproductive Care
          </button>
          <button
            onClick={() => onNavigate('symptoms')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Symptoms Explorer
          </button>
          <button
            onClick={() => onNavigate('diagnosis')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Testing Methods
          </button>
          <button
            onClick={() => onNavigate('treatment')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Treatment Plans
          </button>
          <button
            onClick={() => onNavigate('faqs')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            FAQs & Library
          </button>
          <button
            onClick={onOpenSpecialistFinder}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            Find a Specialist
          </button>
        </nav>

        {/* Legal & Attribution */}
        <div className="pt-4 border-t border-outline-variant/20 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-outline">
          <p>© {new Date().getFullYear()} Femora Health Hub. Designed with Google Stitch.</p>
          <div className="flex gap-4">
            <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer">Terms of Service</span>
            <span className="hover:text-primary cursor-pointer">Clinical Sources</span>
            <span className="hover:text-primary cursor-pointer">HIPAA Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
