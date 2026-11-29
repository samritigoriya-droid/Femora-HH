import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HORMONAL_CONDITIONS } from '../data/healthData';
import { PageId } from '../types';

interface HormonalGuidePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const HormonalGuidePage: React.FC<HormonalGuidePageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [selectedCondition, setSelectedCondition] = useState<string>('all');

  const conditionsToDisplay =
    selectedCondition === 'all'
      ? HORMONAL_CONDITIONS
      : HORMONAL_CONDITIONS.filter((c) => c.id === selectedCondition);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Guides"
        currentPageTitle="Hormonal Health"
        onNavigate={onNavigate}
      />

      {/* Guide Header */}
      <section className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed/40 text-primary border border-primary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">water_drop</span>
          Endocrine &amp; Hormonal Balance
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Understanding Hormonal Health
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Hormones are your body's sophisticated biochemical messengers. When they fall out of equilibrium, it can subtly or severely affect your energy, mental clarity, reproductive cycle, and metabolic vitality. Explore the common hormonal conditions below to understand their biological causes, symptoms, and clinical evaluation protocols.
        </p>

        {/* Filter Jump Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 no-scrollbar">
          <button
            onClick={() => setSelectedCondition('all')}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCondition === 'all'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            All Conditions ({HORMONAL_CONDITIONS.length})
          </button>
          {HORMONAL_CONDITIONS.map((cond) => (
            <button
              key={cond.id}
              onClick={() => setSelectedCondition(cond.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedCondition === cond.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-sm">{cond.icon}</span>
              {cond.name}
            </button>
          ))}
        </div>
      </section>

      {/* Conditions Cards Grid */}
      <div className="space-y-8">
        {conditionsToDisplay.map((cond) => (
          <article
            key={cond.id}
            id={cond.id}
            className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/30 hover:border-primary-fixed-dim/60 shadow-soft transition-all duration-300"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/20">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {cond.icon}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-outline">
                    {cond.category}
                  </span>
                  <h2 className="text-2xl font-bold text-on-surface">{cond.name}</h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('diagnosis')}
                  className="px-3.5 py-1.5 rounded-full bg-white text-xs font-medium text-primary border border-primary-fixed-dim/40 hover:bg-primary-fixed/30 transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">science</span>
                  Testing Options
                </button>
                <button
                  onClick={onOpenSpecialistFinder}
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-xs font-medium text-white hover:bg-primary transition-colors flex items-center gap-1 shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">stethoscope</span>
                  Find Specialist
                </button>
              </div>
            </div>

            {/* Core Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              {/* Left Column: Definition & Symptoms */}
              <div className="space-y-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">info</span>
                    Definition &amp; Overview
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed bg-white/70 p-3.5 rounded-xl border border-outline-variant/20">
                    {cond.definition}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">checklist</span>
                    Common Symptoms
                  </h3>
                  <ul className="space-y-2">
                    {cond.commonSymptoms.map((sym, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-on-surface-variant flex items-start gap-2 bg-white/50 p-2.5 rounded-lg border border-outline-variant/15"
                      >
                        <span className="material-symbols-outlined text-secondary text-sm shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Causes, Evaluation & Treatment */}
              <div className="space-y-5">
                <div className="bg-white/80 p-4 rounded-xl border border-outline-variant/20 space-y-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-outline flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-xs">biotech</span>
                      Underlying Causes
                    </h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {cond.causes}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-outline-variant/15">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-xs">history_edu</span>
                      Clinical Evaluation
                    </h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {cond.evaluation}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-outline-variant/15">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-xs">healing</span>
                      Evidence-Based Treatment
                    </h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {cond.treatment}
                    </p>
                  </div>
                </div>

                {/* Warning Alert */}
                {cond.warningText && (
                  <div className="p-4 rounded-xl bg-primary-fixed/30 border border-primary-fixed-dim/50 flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-xl shrink-0 mt-0.5">
                      medical_services
                    </span>
                    <div>
                      <span className="text-xs font-bold text-primary uppercase tracking-wide block mb-0.5">
                        Clinical Advisory
                      </span>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {cond.warningText}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="mt-12 p-8 rounded-2xl bg-surface-container text-center space-y-4 border border-outline-variant/30">
        <h3 className="text-xl sm:text-2xl font-bold text-on-surface">
          Experiencing Unresolved Symptoms?
        </h3>
        <p className="text-sm text-on-surface-variant max-w-xl mx-auto">
          Our interactive Symptoms Explorer cross-references your inputs against endocrine patterns to highlight topics to discuss with your physician.
        </p>
        <button
          onClick={() => onNavigate('symptoms')}
          className="px-6 py-3 rounded-full bg-primary-container text-white text-sm font-semibold hover:bg-primary transition-colors shadow-md inline-flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-base">analytics</span>
          Open Symptoms Explorer
        </button>
      </section>
    </div>
  );
};
