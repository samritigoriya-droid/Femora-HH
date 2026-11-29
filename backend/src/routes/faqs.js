import { Router } from 'express';
import { faqsController } from '../controllers/faqsController.js';

const router = Router();

router.get('/', faqsController.getAll);

export default router;
