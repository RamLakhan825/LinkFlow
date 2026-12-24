import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import { createLink, listLinks } from '../controllers/linkController.js';

const router = Router();
router.use(protect);
router.get('/', listLinks);
router.post('/', createLink);

export default router;