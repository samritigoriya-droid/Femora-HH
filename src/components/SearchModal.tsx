import React, { useState } from 'react';
import { DIAGNOSTIC_METHODS, FAQS_LIST, HORMONAL_CONDITIONS, REPRODUCTIVE_CONDITIONS, SYMPTOMS_LIST } from '../data/healthData';
import { PageId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingConditions = [...HORMONAL_CONDITIONS, ...REPRODUCTIVE_CONDITIONS].filter(
    (c) =>
      c.name.toLowerCase().includes(trimmed) ||
      c.definition.toLowerCase().includes(trimmed) ||
      c.category.toLowerCase().includes(trimmed)
  );

  const matchingSymptoms = SYMPTOMS_LIST.filter(
    (s) =>
      s.name.toLowerCase().includes(trimmed) ||
      (s.description && s.description.toLowerCase().includes(trimmed)) ||
      s.category.toLowerCase().includes(trimmed)
  );

  const matchingTests = DIAGNOSTIC_METHODS.filter(
    (t) =>
      t.title.toLowerCase().includes(trimmed) ||
      t.description.toLowerCase().includes(trimmed) ||
      t.whatItMeasures.toLowerCase().includes(trimmed)
  );

  const matchingFaqs = FAQS_LIST.filter(
    (f) =>
      f.question.toLowerCase().includes(trimmed) ||
      f.answer.toLowerCase().includes(trimmed)
  );

  const totalResults =
    matchingConditions.length + matchingSymptoms.length + matchingTests.length + matchingFaqs.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-inverse-surface/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-elevated border border-outline-variant/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-outline-variant/30 flex items-center gap-3 bg-surface-container-low">
          <span className="material-symbols-outlined text-primary text-2xl">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search symptoms, conditions (PCOS, thyroid), tests, or FAQs..."
            className="flex-1 bg-transparent text-sm sm:text-base text-on-surface placeholder:text-outline focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-outline hover:text-on-surface p-1 rounded-full text-xs"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs text-on-surface-variant hover:bg-surface-container rounded-md"
          >
            Esc
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!trimmed ? (
            <div className="space-y-4 py-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-outline">
                Popular Health Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {['PCOS', 'Endometriosis', 'Thyroid', 'Irregular Periods', 'Ultrasound', 'Cycle Syncing', 'Cortisol'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-primary-fixed/40 text-xs font-medium text-on-surface-variant transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center text-outline">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p className="text-sm">No matches found for "{query}". Try checking your spelling or broad terms.</p>
            </div>
          ) : (
            <>
              {/* Conditions */}
              {matchingConditions.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-outline mb-2">
                    Conditions & Health Topics ({matchingConditions.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingConditions.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onNavigate(
                            HORMONAL_CONDITIONS.some((hc) => hc.id === c.id)
                              ? 'hormonal-guide'
                              : 'reproductive-guide'
                          );
                          onClose();
                        }}
                        className="w-full text-left p-3 rounded-xl hover:bg-surface-container-low transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary-fixed/30 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-sm">{c.icon}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                              {c.name}
                            </p>
                            <p className="text-xs text-outline line-clamp-1">{c.definition}</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-outline text-sm group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Symptoms */}
              {matchingSymptoms.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-outline mb-2">
                    Symptoms ({matchingSymptoms.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingSymptoms.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          onNavigate('symptoms');
                          onClose();
                        }}
                        className="w-full text-left p-3 rounded-xl hover:bg-surface-container-low transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-secondary-fixed/30 text-secondary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-sm">{s.icon}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                              {s.name}
                            </p>
                            <p className="text-xs text-outline line-clamp-1">{s.description}</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-outline text-sm group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Diagnostic Tests */}
              {matchingTests.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-outline mb-2">
                    Diagnostic Tests ({matchingTests.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingTests.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          onNavigate('diagnosis');
                          onClose();
                        }}
                        className="w-full text-left p-3 rounded-xl hover:bg-surface-container-low transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-tertiary-fixed/30 text-tertiary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-sm">{t.icon}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                              {t.title}
                            </p>
                            <p className="text-xs text-outline line-clamp-1">{t.whatItMeasures}</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-outline text-sm group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {matchingFaqs.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-outline mb-2">
                    Frequently Asked Questions ({matchingFaqs.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingFaqs.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          onNavigate('faqs');
                          onClose();
                        }}
                        className="w-full text-left p-3 rounded-xl hover:bg-surface-container-low transition-colors group"
                      >
                        <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                          {f.question}
                        </p>
                        <p className="text-xs text-outline line-clamp-2 mt-0.5">{f.answer}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
