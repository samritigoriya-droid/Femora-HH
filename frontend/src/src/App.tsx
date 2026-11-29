import React, { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { SpecialistModal } from './components/SpecialistModal';
import { DiagnosisTestingPage } from './pages/DiagnosisTestingPage';
import { FaqsResourcesPage } from './pages/FaqsResourcesPage';
import { HomePage } from './pages/HomePage';
import { HormonalGuidePage } from './pages/HormonalGuidePage';
import { ReproductiveGuidePage } from './pages/ReproductiveGuidePage';
import { SymptomsExplorerPage } from './pages/SymptomsExplorerPage';
import { TreatmentManagementPage } from './pages/TreatmentManagementPage';
import { PageId } from './types';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [specialistModalOpen, setSpecialistModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Sync with browser hash if present
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'hormonal-guide',
        'reproductive-guide',
        'symptoms',
        'diagnosis',
        'treatment',
        'faqs',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'hormonal-guide':
        return (
          <HormonalGuidePage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'reproductive-guide':
        return (
          <ReproductiveGuidePage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'symptoms':
        return (
          <SymptomsExplorerPage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'diagnosis':
        return (
          <DiagnosisTestingPage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'treatment':
        return (
          <TreatmentManagementPage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      case 'faqs':
        return (
          <FaqsResourcesPage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col pt-16 pb-20 md:pb-0 selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Top Application Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 w-full py-6">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
      />

      {/* Mobile Docked Bottom Navigation */}
      <BottomNav
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenSpecialistFinder={() => setSpecialistModalOpen(true)}
      />

      {/* Specialist Finder Dialog */}
      <SpecialistModal
        isOpen={specialistModalOpen}
        onClose={() => setSpecialistModalOpen(false)}
      />

      {/* Universal Search Dialog */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
};
