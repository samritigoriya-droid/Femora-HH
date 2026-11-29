import { Router } from 'express';
import { symptomsController } from '../controllers/symptomsController.js';

const router = Router();

router.get('/', symptomsController.getAll);
router.post('/match', symptomsController.match);

export default router;
