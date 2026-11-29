import { Router } from 'express';
import specialistsRoutes from './specialists.js';
import appointmentsRoutes from './appointments.js';
import symptomsRoutes from './symptoms.js';
import guidesRoutes from './guides.js';
import diagnosticsRoutes from './diagnostics.js';
import faqsRoutes from './faqs.js';
import toolkitsRoutes from './toolkits.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Femora Health API',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

router.use('/specialists', specialistsRoutes);
router.use('/appointments', appointmentsRoutes);
router.use('/symptoms', symptomsRoutes);
router.use('/guides', guidesRoutes);
router.use('/diagnostics', diagnosticsRoutes);
router.use('/faqs', faqsRoutes);
router.use('/toolkits', toolkitsRoutes);

export default router;
