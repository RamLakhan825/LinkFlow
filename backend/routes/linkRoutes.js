import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import { createLink, listLinks, updateLink, deleteLink } from '../controllers/linkController.js';

const router = Router();
router.use(protect);
router.get('/', listLinks);
router.post('/', createLink);
router.patch('/:id', updateLink);
router.delete('/:id', deleteLink);

export default router;