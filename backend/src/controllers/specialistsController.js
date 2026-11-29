import { db } from '../data/db.js';

export const specialistsController = {
  getAll: (req, res, next) => {
    try {
      const { category, search, telehealth } = req.query;
      let specialists = db.get().specialists || [];

      if (category && category !== 'All') {
        specialists = specialists.filter((s) => s.category === category || s.specialty === category);
      }

      if (telehealth === 'true') {
        specialists = specialists.filter((s) => s.telehealth === true);
      }

      if (search) {
        const query = search.toLowerCase();
        specialists = specialists.filter((s) =>
          s.name.toLowerCase().includes(query) ||
          s.hospital.toLowerCase().includes(query) ||
          s.title.toLowerCase().includes(query) ||
          (s.tags && s.tags.some((tag) => tag.toLowerCase().includes(query)))
        );
      }

      res.json({
        success: true,
        count: specialists.length,
        data: specialists
      });
    } catch (err) {
      next(err);
    }
  },

  getById: (req, res, next) => {
    try {
      const { id } = req.params;
      const specialist = (db.get().specialists || []).find((s) => s.id === id);

      if (!specialist) {
        return res.status(404).json({
          success: false,
          error: `Specialist not found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: specialist
      });
    } catch (err) {
      next(err);
    }
  }
};
