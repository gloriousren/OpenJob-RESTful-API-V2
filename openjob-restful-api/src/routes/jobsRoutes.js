import express from 'express';
import {
    postJob,
    getJobs,
    getJobsByCompanyId,
    getJobsByCategoryId,
    getJobById,
    putJobById,
    deleteJobById,
} from '../controllers/jobsController.js';
import {
    postBookmark,
    getBookmarkById,
    deleteBookmark,
} from '../controllers/bookmarksController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import { JobPayloadSchema } from '../validators/jobsValidator.js';

const router = express.Router();

// Public routes (static paths MUST come before /:id)
router.get('/', getJobs);
router.get('/company/:companyId', getJobsByCompanyId);
router.get('/category/:categoryId', getJobsByCategoryId);
router.get('/:id', getJobById);

// Protected Job routes
router.post('/', authenticateToken, validate(JobPayloadSchema), postJob);
router.put('/:id', authenticateToken, validate(JobPayloadSchema), putJobById);
router.delete('/:id', authenticateToken, deleteJobById);

// Protected Bookmark routes under /jobs/:jobId/bookmark
router.post('/:jobId/bookmark', authenticateToken, postBookmark);
router.get('/:jobId/bookmark/:id', authenticateToken, getBookmarkById);
router.delete('/:jobId/bookmark', authenticateToken, deleteBookmark);

export default router;