import { Router } from 'express';
import { diagnosticsController } from '../controllers/diagnosticsController.js';

const router = Router();

router.get('/', diagnosticsController.getAll);
router.get('/red-flags', diagnosticsController.getRedFlags);

export default router;
