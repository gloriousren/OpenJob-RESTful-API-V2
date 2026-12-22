import express from 'express';
import { postUser, getUserById, putUserById } from '../controllers/usersController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import { PostUserPayloadSchema } from '../validators/usersValidator.js';

const router = express.Router();

router.post('/', validate(PostUserPayloadSchema), postUser);
router.get('/:id', getUserById);
router.put('/:id', authenticateToken, putUserById);

export default router;