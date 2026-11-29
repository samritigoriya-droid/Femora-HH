import { db } from '../data/db.js';

export const appointmentsController = {
  getAll: (req, res, next) => {
    try {
      const appointments = db.get().appointments || [];
      res.json({
        success: true,
        count: appointments.length,
        data: appointments
      });
    } catch (err) {
      next(err);
    }
  },

  create: (req, res, next) => {
    try {
      const {
        specialistId,
        specialistName,
        patientName,
        patientEmail,
        patientPhone,
        appointmentDate,
        telehealth,
        reason
      } = req.body;

      if (!specialistId || !specialistName) {
        return res.status(400).json({
          success: false,
          error: 'specialistId and specialistName are required fields.'
        });
      }

      const newAppointment = {
        id: `apt-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        specialistId,
        specialistName,
        patientName: patientName || 'Patient Guest',
        patientEmail: patientEmail || 'guest@example.com',
        patientPhone: patientPhone || '',
        appointmentDate: appointmentDate || 'Upcoming Consult',
        telehealth: Boolean(telehealth),
        reason: reason || 'General consultation',
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      db.update((data) => {
        data.appointments = [newAppointment, ...(data.appointments || [])];
        return data;
      });

      res.status(201).json({
        success: true,
        message: 'Consultation successfully scheduled.',
        data: newAppointment
      });
    } catch (err) {
      next(err);
    }
  }
};
