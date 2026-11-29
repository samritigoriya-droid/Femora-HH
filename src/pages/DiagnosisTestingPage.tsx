import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DIAGNOSTIC_METHODS } from '../data/healthData';
import { PageId } from '../types';

interface DiagnosisTestingPageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const DiagnosisTestingPage: React.FC<DiagnosisTestingPageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [prepChecklist, setPrepChecklist] = useState<{ [key: string]: boolean }>({
    track: true,
    meds: false,
    questions: true,
    fasting: false,
  });

  const toggleCheck = (key: string) => {
    setPrepChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Guides"
        currentPageTitle="Diagnosis & Testing"
        onNavigate={onNavigate}
      />

      {/* Header */}
      <section className="mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-fixed text-tertiary border border-tertiary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">biotech</span>
          Clinical Diagnostic Protocols
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Diagnosis &amp; Testing
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Understanding common medical evaluation methods, imaging technologies, and endocrine laboratory panels. We demystify the medical jargon so you know exactly what each test measures and how to comfortably prepare.
        </p>
      </section>

      {/* Common Diagnostic Methods Grid */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">science</span>
            Common Diagnostic Methods
          </h2>
          <span className="text-xs text-outline hidden sm:block">
            Click any procedure card to expand preparation &amp; biomarker details
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIAGNOSTIC_METHODS.map((method) => {
            const isExpanded = selectedMethod === method.id;
            return (
              <div
                key={method.id}
                onClick={() => setSelectedMethod(isExpanded ? null : method.id)}
                className={`bg-surface-container-low rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'border-primary ring-2 ring-primary/20 bg-white shadow-elevated'
                    : 'border-outline-variant/30 hover:border-primary-fixed-dim/60 hover:shadow-soft'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-xl">{method.icon}</span>
                    </div>
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-outline px-2.5 py-0.5 rounded-full bg-white/80 border border-outline-variant/20">
                      {method.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-on-surface">{method.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {method.description}
                    </p>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-outline-variant/20 space-y-3 text-xs animate-in fade-in duration-200">
                      <div className="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/20">
                        <strong className="text-primary block font-semibold mb-0.5">
                          What It Measures:
                        </strong>
                        <p className="text-on-surface-variant leading-relaxed">
                          {method.whatItMeasures}
                        </p>
                      </div>

                      <div className="bg-secondary-fixed/20 p-3 rounded-xl border border-secondary-fixed-dim/30">
                        <strong className="text-secondary block font-semibold mb-0.5">
                          How to Prepare:
                        </strong>
                        <p className="text-on-surface-variant leading-relaxed">
                          {method.preparation}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-outline block">
                          Common Clinical Indications:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {method.commonIndications.map((ind, i) => (
                            <span
                              key={i}
                              className="text-[10px] bg-white text-on-surface-variant px-2 py-0.5 rounded-md border border-outline-variant/20"
                            >
                              {ind}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-outline-variant/15 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>{isExpanded ? 'Show Less' : 'View Protocol Details'}</span>
                  <span className="material-symbols-outlined text-sm">
                    {isExpanded ? 'expand_less' : 'expand_more'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Red Flags: When to See a Doctor */}
      <section className="bg-error-container/20 border border-error-container/60 rounded-3xl p-6 sm:p-8 mb-12">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-error text-white flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-2xl">warning</span>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-error block">
                Clinical Red Flags
              </span>
              <h2 className="text-2xl font-bold text-on-surface">When to See a Doctor</h2>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              While occasional minor cycle variations can be benign, certain persistent or acute indicators require prompt clinical attention:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Persistent, severe pelvic pain that interferes with daily tasks or sleep',
                'Soaking through two or more pads/tampons per hour for two hours in a row',
                'Unexplained absence of a period for over 90 days (amenorrhea)',
                'Sudden severe acute one-sided pelvic pain with nausea (possible ovarian torsion)',
                'Cycles consistently lasting shorter than 21 days or longer than 35 days',
                'Post-menopausal bleeding or bleeding after sexual intercourse',
              ].map((flag, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 p-3 rounded-xl border border-error-container flex items-start gap-2.5 text-xs text-on-surface shadow-xs"
                >
                  <span className="material-symbols-outlined text-error text-base shrink-0 mt-0.5">
                    emergency
                  </span>
                  <span>{flag}</span>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <button
                onClick={onOpenSpecialistFinder}
                className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-container transition-all shadow-sm flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">stethoscope</span>
                Schedule a Consultation with a Specialist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Appointment Preparation Checklist */}
      <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 border border-outline-variant/30 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">fact_check</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-on-surface">
                Preparing for Your Medical Appointment
              </h3>
              <p className="text-xs text-outline">
                Step-by-step checklist to maximize your time and advocacy during clinical consults.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              alert('Checklist copied to clipboard!');
            }}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-sm">content_copy</span>
            Copy Checklist
          </button>
        </div>

        <div className="space-y-3">
          {[
            {
              key: 'track',
              title: 'Cycle & Symptom Log',
              desc: 'Log the first day of your last 3–6 periods, length of bleeding, and peak pain or mood changes.',
            },
            {
              key: 'meds',
              title: 'Complete Supplement & Medication Roster',
              desc: 'Bring exact dosages of all prescription medications, oral contraceptives, herbs, and vitamins.',
            },
            {
              key: 'questions',
              title: 'Written Questions List',
              desc: 'Write down your top 3 questions in advance to ensure the most pressing concerns are addressed.',
            },
            {
              key: 'fasting',
              title: 'Confirm Fasting or Cycle Timing Requirements',
              desc: 'Confirm if blood panels require overnight 8–12 hour water-only fasting or cycle Day 3 / Day 21 timing.',
            },
          ].map((item) => (
            <div
              key={item.key}
              onClick={() => toggleCheck(item.key)}
              className="p-3.5 rounded-xl bg-white border border-outline-variant/30 hover:border-primary-fixed-dim cursor-pointer flex items-start gap-3 transition-colors"
            >
              <div
                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  prepChecklist[item.key]
                    ? 'bg-primary text-white'
                    : 'border border-outline-variant bg-surface'
                }`}
              >
                {prepChecklist[item.key] && (
                  <span className="material-symbols-outlined text-sm font-bold">check</span>
                )}
              </div>
              <div>
                <span
                  className={`text-sm font-semibold block ${
                    prepChecklist[item.key] ? 'line-through text-outline' : 'text-on-surface'
                  }`}
                >
                  {item.title}
                </span>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
