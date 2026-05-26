import { Router } from 'express';
import agentRouter from './agent.js';

const router = Router();

router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

router.use('/agent', agentRouter);

export default router;
