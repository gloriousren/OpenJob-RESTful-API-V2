import express from 'express';
import {
    getProfile,
    getProfileApplications,
    getProfileBookmarks,
} from '../controllers/profileController.js';
import authenticateToken from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticateToken, getProfile);
router.get('/applications', authenticateToken, getProfileApplications);
router.get('/bookmarks', authenticateToken, getProfileBookmarks);

export default router;