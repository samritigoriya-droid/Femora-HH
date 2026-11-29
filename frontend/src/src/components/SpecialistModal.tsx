import React, { useState } from 'react';
import { SPECIALISTS_LIST } from '../data/healthData';
import { Specialist } from '../types';

interface SpecialistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpecialistModal: React.FC<SpecialistModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [telehealthOnly, setTelehealthOnly] = useState<boolean>(false);
  const [bookedSpecialist, setBookedSpecialist] = useState<Specialist | null>(null);

  if (!isOpen) return null;

  const specialties = ['All', 'Reproductive Endocrinology', 'Advanced Gynecologic Surgery', 'Hormonal & Thyroid Health', 'Andrology & Male Reproductive Medicine'];

  const filteredSpecialists = SPECIALISTS_LIST.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchesTelehealth = !telehealthOnly || doc.telehealth;

    return matchesSearch && matchesSpecialty && matchesTelehealth;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-inverse-surface/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-surface-container-lowest rounded-2xl shadow-elevated border border-outline-variant/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary-container p-6 text-white flex items-center justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-medium">
              <span className="material-symbols-outlined text-xs">verified</span>
              Board-Certified Providers
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-headline-md">
              Find a Hormone & Reproductive Specialist
            </h2>
            <p className="text-xs sm:text-sm text-on-primary-container">
              Verified clinical experts specializing in endocrinology, fertility, and reproductive health.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {bookedSpecialist ? (
            <div className="p-8 text-center space-y-4 bg-primary-fixed/20 rounded-2xl border border-primary-fixed-dim/40">
              <div className="w-16 h-16 rounded-full bg-primary-container text-white mx-auto flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Consultation Request Sent!</h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                Thank you! You have requested an initial consultation with{' '}
                <strong className="text-primary">{bookedSpecialist.name}</strong> for{' '}
                <strong>{bookedSpecialist.availableNext}</strong>. Our clinical coordinator will reach out to confirm your appointment details.
              </p>
              <button
                onClick={() => setBookedSpecialist(null)}
                className="mt-4 px-6 py-2.5 bg-primary-container text-white rounded-full text-sm font-medium hover:bg-primary transition-colors"
              >
                Book Another Specialist
              </button>
            </div>
          ) : (
            <>
              {/* Search & Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg">
                    search
                  </span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by specialist name, condition (PCOS, thyroid), hospital..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-on-surface-variant cursor-pointer self-center px-3 py-2 bg-surface-container-low rounded-xl border border-outline-variant/30 hover:bg-surface-container">
                  <input
                    type="checkbox"
                    checked={telehealthOnly}
                    onChange={(e) => setTelehealthOnly(e.target.checked)}
                    className="rounded text-primary focus:ring-primary accent-primary"
                  />
                  <span>Telehealth Available</span>
                </label>
              </div>

              {/* Specialty pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
                {specialties.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full transition-all ${
                      selectedSpecialty === spec
                        ? 'bg-primary-container text-white font-medium shadow-sm'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {spec === 'All' ? 'All Specialties' : spec}
                  </button>
                ))}
              </div>

              {/* Specialists List */}
              <div className="space-y-3 pt-1">
                {filteredSpecialists.length === 0 ? (
                  <div className="p-8 text-center text-outline">
                    <span className="material-symbols-outlined text-4xl mb-2">person_off</span>
                    <p className="text-sm">No specialists match your criteria. Try adjusting your filters.</p>
                  </div>
                ) : (
                  filteredSpecialists.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 hover:border-primary-fixed-dim/60 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <img
                          src={doc.avatar}
                          alt={doc.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-primary-fixed shadow-sm shrink-0"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-on-surface text-base">{doc.name}</h4>
                            <span className="inline-flex items-center text-xs text-amber-600 font-semibold gap-0.5">
                              <span className="material-symbols-outlined text-sm text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                                star
                              </span>
                              {doc.rating} ({doc.reviewsCount})
                            </span>
                            {doc.telehealth && (
                              <span className="text-[10px] bg-tertiary-fixed text-tertiary-container px-2 py-0.5 rounded-full font-medium">
                                Video Consult
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-primary font-medium">{doc.title}</p>
                          <p className="text-xs text-outline flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">apartment</span>
                            {doc.hospital}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {doc.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] bg-white text-on-surface-variant px-2 py-0.5 rounded-md border border-outline-variant/20"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-outline-variant/20">
                        <span className="text-xs text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs text-secondary">
                            calendar_today
                          </span>
                          {doc.availableNext}
                        </span>
                        <button
                          onClick={() => setBookedSpecialist(doc)}
                          className="px-4 py-2 bg-primary text-white rounded-full text-xs font-medium hover:bg-primary-container transition-all shadow-sm"
                        >
                          Book Consult
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
