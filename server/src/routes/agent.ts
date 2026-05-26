import { Router } from 'express';
import { chat } from '../controllers/agent.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/chat', asyncHandler(chat));

export default router;
