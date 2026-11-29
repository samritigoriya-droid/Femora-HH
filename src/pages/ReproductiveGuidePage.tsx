import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { REPRODUCTIVE_CONDITIONS } from '../data/healthData';
import { ConditionInfo, PageId } from '../types';

interface ReproductiveGuidePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const ReproductiveGuidePage: React.FC<ReproductiveGuidePageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [activeTab, setActiveTab] = useState<'female' | 'male'>('female');
  const [selectedCondition, setSelectedCondition] = useState<ConditionInfo | null>(null);

  const femaleConditions = REPRODUCTIVE_CONDITIONS.filter(
    (c) => c.category === 'Female Reproductive'
  );
  const maleConditions = REPRODUCTIVE_CONDITIONS.filter(
    (c) => c.category === 'Male Reproductive'
  );

  const displayedConditions = activeTab === 'female' ? femaleConditions : maleConditions;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Guides"
        currentPageTitle="Reproductive Health"
        onNavigate={onNavigate}
      />

      {/* Page Header */}
      <section className="mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/50 text-secondary border border-secondary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">spa</span>
          Restorative Reproductive Medicine
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Reproductive Health
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Compassionate, specialized care for your reproductive journey. Explore common structural and cyclical conditions, symptoms, diagnostic imaging, and evidence-based treatment options in a supportive clinical environment.
        </p>

        {/* Category Selector Tabs */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => setActiveTab('female')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'female'
                ? 'bg-primary-container text-white shadow-md'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
            }`}
          >
            <span className="material-symbols-outlined text-base">spa</span>
            <span>Female &amp; Comprehensive Care</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-bold">
              {femaleConditions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('male')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'male'
                ? 'bg-primary-container text-white shadow-md'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
            }`}
          >
            <span className="material-symbols-outlined text-base">male</span>
            <span>Male Specific Care</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-bold">
              {maleConditions.length}
            </span>
          </button>
        </div>
      </section>

      {/* Conditions Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedConditions.map((cond) => (
          <div
            key={cond.id}
            onClick={() => setSelectedCondition(cond)}
            className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:border-primary-fixed-dim/60 hover:shadow-[0_8px_25px_rgba(124,9,61,0.08)] transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {cond.icon}
                  </span>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-outline px-2.5 py-1 rounded-full bg-white/80 border border-outline-variant/20">
                  {cond.category}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  {cond.name}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-3 mt-1.5 leading-relaxed">
                  {cond.definition}
                </p>
              </div>

              {/* Sample symptoms pill */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-semibold text-outline uppercase tracking-wider">
                  Key Indicators:
                </span>
                <div className="space-y-1">
                  {cond.commonSymptoms.slice(0, 2).map((s, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-on-surface-variant flex items-center gap-1.5 bg-white/60 px-2 py-1 rounded-md"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      <span className="truncate">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs font-semibold text-primary group-hover:underline flex items-center gap-1">
                Clinical Overview
                <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">
                  chevron_right
                </span>
              </span>
              <span className="material-symbols-outlined text-outline text-lg group-hover:text-primary transition-colors">
                open_in_new
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Expanded Condition Modal / Drawer */}
      {selectedCondition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-inverse-surface/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedCondition(null)}
          />

          <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-elevated border border-outline-variant/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-primary-container p-6 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">
                    {selectedCondition.icon}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-on-primary-container">
                    {selectedCondition.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold">{selectedCondition.name}</h2>
                </div>
              </div>
              <button
                onClick={() => setSelectedCondition(null)}
                className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Clinical Definition
                </h4>
                <p className="text-on-surface-variant leading-relaxed">
                  {selectedCondition.definition}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">checklist</span>
                  Reported Symptoms
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCondition.commonSymptoms.map((sym, i) => (
                    <li
                      key={i}
                      className="text-xs bg-white p-2.5 rounded-lg border border-outline-variant/20 flex items-start gap-2"
                    >
                      <span className="material-symbols-outlined text-secondary text-sm shrink-0">
                        check
                      </span>
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-outline-variant/20">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-outline mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">science</span>
                    Diagnostic Evaluation
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {selectedCondition.evaluation}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-outline-variant/20">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">healing</span>
                    Treatment Approaches
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {selectedCondition.treatment}
                  </p>
                </div>
              </div>

              {selectedCondition.warningText && (
                <div className="p-4 rounded-xl bg-error-container/40 border border-error-container text-on-error-container flex items-start gap-3">
                  <span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">
                    warning
                  </span>
                  <div>
                    <span className="text-xs font-bold block mb-0.5">When to Seek Prompt Care</span>
                    <p className="text-xs leading-relaxed">{selectedCondition.warningText}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => {
                  setSelectedCondition(null);
                  onNavigate('diagnosis');
                }}
                className="px-4 py-2 text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">biotech</span>
                View Testing Procedures
              </button>

              <button
                onClick={() => {
                  setSelectedCondition(null);
                  onOpenSpecialistFinder();
                }}
                className="px-5 py-2.5 rounded-full bg-primary-container text-white text-xs font-semibold hover:bg-primary transition-colors shadow-sm flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">stethoscope</span>
                Find a Specialist for {selectedCondition.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
