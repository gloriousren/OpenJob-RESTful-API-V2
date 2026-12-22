import express from 'express';
import {
    postAuthentication,
    putAuthentication,
    deleteAuthentication,
} from '../controllers/authenticationsController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import {
    PostAuthenticationPayloadSchema,
    PutAuthenticationPayloadSchema,
    DeleteAuthenticationPayloadSchema,
} from '../validators/authenticationsValidator.js';

const router = express.Router();

router.post('/', validate(PostAuthenticationPayloadSchema), postAuthentication);
router.put('/', validate(PutAuthenticationPayloadSchema), putAuthentication);
router.delete('/', authenticateToken, validate(DeleteAuthenticationPayloadSchema), deleteAuthentication);

export default router;