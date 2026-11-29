import { Router } from 'express';
import { appointmentsController } from '../controllers/appointmentsController.js';

const router = Router();

router.get('/', appointmentsController.getAll);
router.post('/', appointmentsController.create);

export default router;
