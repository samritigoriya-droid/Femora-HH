import { db } from '../data/db.js';

export const toolkitsController = {
  getAll: (req, res, next) => {
    try {
      const toolkits = db.get().toolkits || [];
      res.json({
        success: true,
        count: toolkits.length,
        data: toolkits
      });
    } catch (err) {
      next(err);
    }
  },

  download: (req, res, next) => {
    try {
      const { id } = req.params;
      const toolkit = (db.get().toolkits || []).find((t) => t.id === id);

      if (!toolkit) {
        return res.status(404).json({
          success: false,
          error: `Toolkit with ID ${id} not found.`
        });
      }

      // Increment download counter
      db.update((data) => {
        const item = (data.toolkits || []).find((t) => t.id === id);
        if (item) {
          item.downloadCount = (item.downloadCount || 0) + 1;
        }
        return data;
      });

      res.json({
        success: true,
        message: `Toolkit '${toolkit.title}' successfully verified and downloaded.`,
        data: {
          id: toolkit.id,
          title: toolkit.title,
          type: toolkit.type,
          downloadCount: (toolkit.downloadCount || 0) + 1,
          timestamp: new Date().toISOString()
        }
      });
    } catch (err) {
      next(err);
    }
  }
};
