import { Router } from 'express';
import { toolkitsController } from '../controllers/toolkitsController.js';

const router = Router();

router.get('/', toolkitsController.getAll);
router.post('/:id/download', toolkitsController.download);

export default router;
