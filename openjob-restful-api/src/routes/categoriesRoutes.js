import express from 'express';
import {
    postCategory,
    getCategories,
    getCategoryById,
    putCategoryById,
    deleteCategoryById,
} from '../controllers/categoriesController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import { CategoryPayloadSchema } from '../validators/categoriesValidator.js';

const router = express.Router();

router.get('/', getCategories);
router.get('/:id', getCategoryById);
router.post('/', authenticateToken, validate(CategoryPayloadSchema), postCategory);
router.put('/:id', authenticateToken, validate(CategoryPayloadSchema), putCategoryById);
router.delete('/:id', authenticateToken, deleteCategoryById);

export default router;