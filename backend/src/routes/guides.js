import { Router } from 'express';
import { guidesController } from '../controllers/guidesController.js';

const router = Router();

router.get('/hormonal', guidesController.getHormonalGuides);
router.get('/reproductive', guidesController.getReproductiveGuides);
router.get('/:id', guidesController.getById);

export default router;
