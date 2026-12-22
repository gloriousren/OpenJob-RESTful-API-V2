import express from 'express';
import {
    postCompany,
    getCompanies,
    getCompanyById,
    putCompanyById,
    deleteCompanyById,
} from '../controllers/companiesController.js';
import validate from '../middlewares/validate.js';
import authenticateToken from '../middlewares/auth.js';
import { CompanyPayloadSchema } from '../validators/companiesValidator.js';

const router = express.Router();

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', authenticateToken, validate(CompanyPayloadSchema), postCompany);
router.put('/:id', authenticateToken, validate(CompanyPayloadSchema), putCompanyById);
router.delete('/:id', authenticateToken, deleteCompanyById);

export default router;