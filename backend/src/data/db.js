import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  initialSpecialists,
  initialSymptoms,
  topicDatabase,
  initialFaqs,
  initialToolkits,
  initialDiagnostics
} from './mockData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.join(__dirname, 'db.json');

let memoryStore = null;

function getDefaultData() {
  return {
    specialists: initialSpecialists,
    symptoms: initialSymptoms,
    topics: topicDatabase,
    faqs: initialFaqs,
    toolkits: initialToolkits,
    diagnostics: initialDiagnostics,
    appointments: [
      {
        id: 'apt-sample-1',
        specialistId: 'spec-1',
        specialistName: 'Dr. Elena Rostova, MD',
        patientName: 'Jane Doe',
        patientEmail: 'jane.doe@example.com',
        appointmentDate: 'Tomorrow, 10:00 AM',
        telehealth: true,
        reason: 'Initial consultation regarding PCOS and cycle tracking',
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
    ],
    inquiries: []
  };
}

function loadDatabase() {
  if (memoryStore) {
    return memoryStore;
  }

  try {
    if (!fs.existsSync(dbFilePath)) {
      const defaultData = getDefaultData();
      try {
        fs.writeFileSync(dbFilePath, JSON.stringify(defaultData, null, 2), 'utf-8');
      } catch (writeErr) {
        console.warn('Filesystem read-only or error writing db.json, using in-memory store:', writeErr.message);
        memoryStore = defaultData;
      }
      return defaultData;
    }

    const raw = fs.readFileSync(dbFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error accessing db.json, falling back to memory store:', err.message);
    if (!memoryStore) {
      memoryStore = getDefaultData();
    }
    return memoryStore;
  }
}

function saveDatabase(data) {
  memoryStore = data;
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Persistent write skipped:', err.message);
  }
}

export const db = {
  get: () => loadDatabase(),
  update: (updater) => {
    const current = loadDatabase();
    const updated = updater(current);
    saveDatabase(updated);
    return updated;
  }
};
