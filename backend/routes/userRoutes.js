import { Router } from 'express';
import { saveUSer } from '../controllers/userController.js';

const router = Router();
router.post('/', saveUSer);
export default router;