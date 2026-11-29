import { Router } from 'express';
import { specialistsController } from '../controllers/specialistsController.js';

const router = Router();

router.get('/', specialistsController.getAll);
router.get('/:id', specialistsController.getById);

export default router;
