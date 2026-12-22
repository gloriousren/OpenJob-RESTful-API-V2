import express from 'express';
import {
  postDocument,
  getDocuments,
  getDocumentById,
  deleteDocumentById,
} from '../controllers/documentsController.js';
import authenticateToken from '../middlewares/auth.js';
import uploadPdfMiddleware from '../middlewares/uploadPdf.js';

const router = express.Router();

router.post('/', authenticateToken, uploadPdfMiddleware, postDocument);
router.get('/', getDocuments);
router.get('/:id', getDocumentById);
router.delete('/:id', authenticateToken, deleteDocumentById);

export default router;