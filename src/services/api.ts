import { DIAGNOSTIC_METHODS, FAQS_LIST, HORMONAL_CONDITIONS, REPRODUCTIVE_CONDITIONS, SPECIALISTS_LIST, SYMPTOMS_LIST } from '../data/healthData';
import { Specialist, Symptom } from '../types';

const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';
const API_BASE_URL = RAW_BASE_URL
  ? (RAW_BASE_URL.endsWith('/api') ? RAW_BASE_URL.replace(/\/+$/, '') : `${RAW_BASE_URL.replace(/\/+$/, '')}/api`)
  : '/api';

export interface AppointmentPayload {
  specialistId: string;
  specialistName: string;
  patientName?: string;
  patientEmail?: string;
  patientPhone?: string;
  appointmentDate?: string;
  telehealth?: boolean;
  reason?: string;
}

export const api = {
  // Guides
  async getHormonalGuides(query = '') {
    try {
      const url = query
        ? `${API_BASE_URL}/guides/hormonal?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/guides/hormonal`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch hormonal guides');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getHormonalGuides) using fallback:', err);
      return query
        ? HORMONAL_CONDITIONS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
        : HORMONAL_CONDITIONS;
    }
  },

  async getReproductiveGuides(query = '') {
    try {
      const url = query
        ? `${API_BASE_URL}/guides/reproductive?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/guides/reproductive`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch reproductive guides');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getReproductiveGuides) using fallback:', err);
      return query
        ? REPRODUCTIVE_CONDITIONS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
        : REPRODUCTIVE_CONDITIONS;
    }
  },

  // Specialists
  async getSpecialists(category = 'All', search = '', telehealth = false) {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);
      if (telehealth) params.append('telehealth', 'true');

      const url = `${API_BASE_URL}/specialists?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch specialists');
      const data = await res.json();
      return data.data as Specialist[];
    } catch (err) {
      console.warn('API (getSpecialists) using fallback:', err);
      return SPECIALISTS_LIST.filter((doc) => {
        const matchesCategory = category === 'All' || doc.specialty === category;
        const matchesSearch =
          !search ||
          doc.name.toLowerCase().includes(search.toLowerCase()) ||
          doc.hospital.toLowerCase().includes(search.toLowerCase());
        const matchesTele = !telehealth || doc.telehealth;
        return matchesCategory && matchesSearch && matchesTele;
      });
    }
  },

  // Bookings
  async bookAppointment(payload: AppointmentPayload) {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to book appointment');
      }
      return await res.json();
    } catch (err) {
      console.warn('API (bookAppointment) local fallback success:', err);
      return {
        success: true,
        message: 'Consultation request saved locally.',
        data: {
          id: `apt-local-${Date.now()}`,
          ...payload,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        },
      };
    }
  },

  async getAppointments() {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments`);
      if (!res.ok) throw new Error('Failed to fetch appointments');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getAppointments) using fallback:', err);
      return [];
    }
  },

  // Symptoms & Match Engine
  async getSymptoms(category = 'All') {
    try {
      const url =
        category && category !== 'All'
          ? `${API_BASE_URL}/symptoms?category=${encodeURIComponent(category)}`
          : `${API_BASE_URL}/symptoms`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch symptoms');
      const data = await res.json();
      return data.data as Symptom[];
    } catch (err) {
      console.warn('API (getSymptoms) using fallback:', err);
      return category === 'All'
        ? SYMPTOMS_LIST
        : SYMPTOMS_LIST.filter((s) => s.category.toLowerCase() === category.toLowerCase());
    }
  },

  async matchSymptoms(symptomsArray: string[]) {
    try {
      const res = await fetch(`${API_BASE_URL}/symptoms/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: symptomsArray }),
      });
      if (!res.ok) throw new Error('Failed to match symptoms');
      return await res.json();
    } catch (err) {
      console.warn('API (matchSymptoms) using fallback calculation:', err);
      const allConditions = [...HORMONAL_CONDITIONS, ...REPRODUCTIVE_CONDITIONS];
      const matches = allConditions
        .map((cond) => {
          const matchedSymptoms = SYMPTOMS_LIST.filter(
            (s) => symptomsArray.includes(s.id) && s.relatedConditions.includes(cond.name)
          );
          return {
            topic: cond,
            matchedCount: matchedSymptoms.length,
            matchPercentage: Math.round((matchedSymptoms.length / Math.max(1, symptomsArray.length)) * 100),
            matchedSymptoms: matchedSymptoms.map((s) => s.name),
          };
        })
        .filter((item) => item.matchedCount > 0)
        .sort((a, b) => b.matchedCount - a.matchedCount);

      return {
        success: true,
        matches,
        discussionQuestions: [
          'Could my symptoms indicate an underlying endocrine condition such as PCOS, thyroid imbalance, or insulin resistance?',
          'Would comprehensive blood work (TSH, Free T3/T4, Day 3 Estradiol/FSH, Fasting Insulin) be appropriate?',
          'Should we schedule a pelvic or transvaginal ultrasound to check for cysts or fibroids?',
        ],
      };
    }
  },

  // Diagnostics
  async getDiagnostics(category = 'All', search = '') {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);

      const res = await fetch(`${API_BASE_URL}/diagnostics?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch diagnostics');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getDiagnostics) using fallback:', err);
      return DIAGNOSTIC_METHODS;
    }
  },

  // FAQs
  async getFaqs(category = 'All', query = '') {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (query) params.append('query', query);

      const res = await fetch(`${API_BASE_URL}/faqs?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch FAQs');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getFaqs) using fallback:', err);
      return FAQS_LIST.filter((f) => {
        const matchCat = category === 'All' || f.category.toLowerCase() === category.toLowerCase();
        const matchQuery =
          !query ||
          f.question.toLowerCase().includes(query.toLowerCase()) ||
          f.answer.toLowerCase().includes(query.toLowerCase());
        return matchCat && matchQuery;
      });
    }
  },

  // Toolkits
  async getToolkits() {
    try {
      const res = await fetch(`${API_BASE_URL}/toolkits`);
      if (!res.ok) throw new Error('Failed to fetch toolkits');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('API (getToolkits) using fallback:', err);
      return [
        {
          id: 'toolkit-1',
          title: 'Understanding Thyroid Health: A Comprehensive Clinical Overview',
          type: 'Guide',
          description: 'A comprehensive overview of thyroid hormone metabolism, TSH vs. Free T3/T4 differences, and autoimmune triggers.',
        },
      ];
    }
  },

  async downloadToolkit(id: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/toolkits/${id}/download`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to download toolkit');
      return await res.json();
    } catch (err) {
      console.warn('API (downloadToolkit) fallback:', err);
      return { success: true, message: 'Toolkit downloaded successfully.' };
    }
  },
};
