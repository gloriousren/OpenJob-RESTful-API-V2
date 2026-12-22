import express from 'express';
import { getBookmarks } from '../controllers/bookmarksController.js';
import authenticateToken from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticateToken, getBookmarks);

export default router;