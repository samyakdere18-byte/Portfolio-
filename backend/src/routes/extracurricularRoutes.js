import express from 'express';
import { getExtracurriculars } from '../controllers/extracurricularController.js';

const router = express.Router();

router.get('/', getExtracurriculars);

export default router;
