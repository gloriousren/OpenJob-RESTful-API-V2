import express from 'express';
import {
    postApplication,
    getApplications,
    getApplicationById,
    getApplicationsByUserId,
    getApplicationsByJobId,
    putApplicationStatusById,
    deleteApplicationById,
} from '../controllers/applicationsController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import {
    PostApplicationPayloadSchema,
    PutApplicationPayloadSchema,
} from '../validators/applicationsValidator.js';

const router = express.Router();

router.post('/', authenticateToken, validate(PostApplicationPayloadSchema), postApplication);
router.get('/', authenticateToken, getApplications);
router.get('/user/:userId', authenticateToken, getApplicationsByUserId);
router.get('/job/:jobId', authenticateToken, getApplicationsByJobId);
router.get('/:id', authenticateToken, getApplicationById);
router.put('/:id', authenticateToken, validate(PutApplicationPayloadSchema), putApplicationStatusById);
router.delete('/:id', authenticateToken, deleteApplicationById);

export default router;