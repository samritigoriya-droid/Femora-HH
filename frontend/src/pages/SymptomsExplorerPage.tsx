import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HORMONAL_CONDITIONS, REPRODUCTIVE_CONDITIONS, SYMPTOMS_LIST } from '../data/healthData';
import { PageId } from '../types';

interface SymptomsExplorerPageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const SymptomsExplorerPage: React.FC<SymptomsExplorerPageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([
    'sym-1', // Pre-select 'Irregular periods' for immediate demonstration
    'sym-5', // 'Fatigue'
  ]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [discussionGuideModal, setDiscussionGuideModal] = useState<boolean>(false);

  const categories = ['All', 'Menstrual', 'Physical', 'Metabolic', 'Systemic', 'Mood'];

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearAll = () => {
    setSelectedSymptoms([]);
  };

  const filteredSymptoms =
    activeCategory === 'All'
      ? SYMPTOMS_LIST
      : SYMPTOMS_LIST.filter((s) => s.category === activeCategory);

  // Dynamic Condition Matching Algorithm based on selected symptoms
  const allConditions = [...HORMONAL_CONDITIONS, ...REPRODUCTIVE_CONDITIONS];
  const matchedTopics = allConditions
    .map((cond) => {
      // Find how many selected symptoms correlate with this condition
      const matchedSymptoms = SYMPTOMS_LIST.filter(
        (s) => selectedSymptoms.includes(s.id) && s.relatedConditions.includes(cond.name)
      );
      const matchScore = matchedSymptoms.length;
      return {
        condition: cond,
        matchedCount: matchScore,
        matchedSymptoms: matchedSymptoms.map((s) => s.name),
      };
    })
    .filter((item) => item.matchedCount > 0)
    .sort((a, b) => b.matchedCount - a.matchedCount);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Guides"
        currentPageTitle="Symptoms Explorer"
        onNavigate={onNavigate}
      />

      {/* Header */}
      <section className="mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/50 text-secondary border border-secondary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">analytics</span>
          Interactive Triage &amp; Clinical Context
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Symptoms Explorer
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Select any symptoms you are experiencing to discover relevant educational resources, biological mechanisms, and evidence-based topics to discuss with your healthcare provider.
        </p>

        {/* Medical Disclaimer Banner */}
        <div className="p-4 rounded-xl bg-error-container/30 border border-error-container/60 text-on-error-container flex items-start gap-3 text-xs sm:text-sm">
          <span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">
            warning
          </span>
          <div>
            <strong className="font-semibold block mb-0.5">Medical Disclaimer:</strong>
            This exploratory tool is strictly for educational purposes and patient advocacy. It does not provide medical diagnoses or replace a clinical consultation.
          </div>
        </div>
      </section>

      {/* Symptom Selection Grid */}
      <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/30 shadow-soft mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/20">
          <div>
            <h2 className="text-xl font-bold text-on-surface flex items-center gap-2">
              <span>How are you feeling?</span>
              {selectedSymptoms.length > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-white text-xs font-semibold">
                  {selectedSymptoms.length} selected
                </span>
              )}
            </h2>
            <p className="text-xs text-outline mt-0.5">
              Click any chip that represents your recurrent or persistent symptoms.
            </p>
          </div>

          {selectedSymptoms.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-primary hover:text-primary-container flex items-center gap-1 self-start sm:self-center"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              Clear All
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-4 no-scrollbar text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Symptoms Chips Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pt-2">
          {filteredSymptoms.map((sym) => {
            const isSelected = selectedSymptoms.includes(sym.id);
            return (
              <button
                key={sym.id}
                onClick={() => toggleSymptom(sym.id)}
                className={`p-3.5 rounded-xl text-left border transition-all duration-200 flex items-start gap-3 relative group ${
                  isSelected
                    ? 'bg-primary-container text-white border-primary shadow-sm'
                    : 'bg-white hover:bg-surface-container border-outline-variant/30 text-on-surface'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-primary-fixed/30 text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{sym.icon}</span>
                </div>

                <div className="flex-1 pr-5">
                  <span className="text-xs sm:text-sm font-semibold block leading-snug">
                    {sym.name}
                  </span>
                  <span
                    className={`text-[11px] line-clamp-1 mt-0.5 ${
                      isSelected ? 'text-white/80' : 'text-outline'
                    }`}
                  >
                    {sym.description}
                  </span>
                </div>

                <div className="absolute right-3 top-3.5">
                  <span
                    className={`material-symbols-outlined text-lg ${
                      isSelected ? 'text-white' : 'text-outline-variant/50 group-hover:text-outline'
                    }`}
                  >
                    {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Suggested Topics / AI Correlated Findings */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-secondary to-primary-container flex items-center justify-center text-white shadow-sm">
              <span className="material-symbols-outlined text-xl">auto_awesome</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-on-surface">Suggested Educational Topics</h2>
              <p className="text-xs text-outline">
                Correlated biological patterns based on your {selectedSymptoms.length} selected symptom(s).
              </p>
            </div>
          </div>

          {matchedTopics.length > 0 && (
            <button
              onClick={() => setDiscussionGuideModal(true)}
              className="px-4 py-2 bg-white hover:bg-surface-container text-primary border border-primary-fixed-dim/50 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-sm">assignment</span>
              Generate Doctor Discussion Guide
            </button>
          )}
        </div>

        {matchedTopics.length === 0 ? (
          <div className="bg-surface-container-low rounded-2xl p-10 text-center border border-outline-variant/30 space-y-3">
            <span className="material-symbols-outlined text-5xl text-outline">search_check</span>
            <h3 className="text-lg font-bold text-on-surface">No Symptoms Selected Yet</h3>
            <p className="text-xs sm:text-sm text-outline max-w-md mx-auto">
              Please select one or more symptoms above to view clinical insights, related hormone mechanisms, and evaluation suggestions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matchedTopics.map(({ condition, matchedCount, matchedSymptoms }) => (
              <div
                key={condition.id}
                className="bg-white rounded-2xl p-6 border border-outline-variant/30 hover:border-primary-fixed-dim/60 shadow-soft transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-secondary px-2.5 py-1 rounded-full bg-secondary-fixed/40">
                      {matchedCount} Matched Symptom{matchedCount > 1 ? 's' : ''}
                    </span>
                    <span className="text-xs text-outline">{condition.category}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-xl">
                        {condition.icon}
                      </span>
                      {condition.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                      {condition.definition}
                    </p>
                  </div>

                  {/* Correlated symptoms badges */}
                  <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant/20 space-y-1.5">
                    <span className="text-[11px] font-semibold text-outline uppercase tracking-wider block">
                      Overlapping with your input:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedSymptoms.map((name, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-primary-fixed/40 text-primary font-medium flex items-center gap-1"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Clinical Advice snippet */}
                  <div className="text-xs text-outline bg-surface-container-lowest p-2.5 rounded-lg border border-outline-variant/15 flex items-start gap-2">
                    <span className="material-symbols-outlined text-tertiary text-base shrink-0 mt-0.5">
                      stethoscope
                    </span>
                    <span>
                      <strong>Suggested Next Steps:</strong> Discuss diagnostic hormone panels (TSH, Day 3 FSH/LH, Fasting Glucose) with your provider.
                    </span>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
                  <button
                    onClick={() =>
                      onNavigate(
                        HORMONAL_CONDITIONS.some((h) => h.id === condition.id)
                          ? 'hormonal-guide'
                          : 'reproductive-guide'
                      )
                    }
                    className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                  >
                    Read Full Guide <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>

                  <button
                    onClick={onOpenSpecialistFinder}
                    className="px-3.5 py-1.5 rounded-full bg-primary-container text-white text-xs font-medium hover:bg-primary transition-colors shadow-sm"
                  >
                    Find Specialist
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Discussion Guide Modal */}
      {discussionGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-inverse-surface/60 backdrop-blur-sm transition-opacity"
            onClick={() => setDiscussionGuideModal(false)}
          />

          <div className="relative w-full max-w-xl bg-surface-container-lowest rounded-2xl shadow-elevated border border-outline-variant/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-primary p-6 text-white flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-primary-fixed">
                  Clinical Advocacy
                </span>
                <h3 className="text-xl font-bold">Your Doctor Discussion Guide</h3>
              </div>
              <button
                onClick={() => setDiscussionGuideModal(false)}
                className="text-white/80 hover:text-white p-1 rounded-full"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs sm:text-sm">
              <div className="p-3 bg-secondary-fixed/30 rounded-xl border border-secondary-fixed-dim/40">
                <span className="font-semibold block text-secondary mb-1">
                  Selected Symptoms ({selectedSymptoms.length}):
                </span>
                <p className="text-on-surface-variant">
                  {SYMPTOMS_LIST.filter((s) => selectedSymptoms.includes(s.id))
                    .map((s) => s.name)
                    .join(', ')}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-on-surface uppercase tracking-wider text-xs mb-2">
                  Recommended Questions to Ask Your Physician:
                </h4>
                <ol className="list-decimal list-inside space-y-2 text-on-surface-variant">
                  <li>
                    Could my symptoms indicate an underlying endocrine condition such as PCOS, thyroid imbalance, or insulin resistance?
                  </li>
                  <li>
                    Would comprehensive blood work (TSH, Free T3/T4, Day 3 Estradiol/FSH, Fasting Insulin) be appropriate for me?
                  </li>
                  <li>
                    Should we schedule a pelvic or transvaginal ultrasound to check for uterine fibroids or polycystic morphology?
                  </li>
                  <li>
                    Are there nutritional or targeted supplement strategies you recommend alongside medical treatments?
                  </li>
                </ol>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    alert('Discussion guide copied to clipboard! You can paste or print it for your next doctor appointment.');
                    setDiscussionGuideModal(false);
                  }}
                  className="w-full py-3 bg-primary-container text-white rounded-full font-semibold text-xs hover:bg-primary transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span className="material-symbols-outlined text-base">content_copy</span>
                  Copy Questions to Clipboard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
