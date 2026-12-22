import fs from 'fs';
import path from 'path';
import documentsRepository from '../repositories/documentsRepository.js';

export const postDocument = async (req, res, next) => {
  try {
    const { filename, originalname, size } = req.file;
    const documentId = await documentsRepository.addDocument({
      userId: req.user.id,
      filename,
      originalName: originalname,
      size,
    });

    return res.status(201).json({
      status: 'success',
      data: {
        documentId,
        filename,
        originalName: originalname,
        size,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getDocuments = async (req, res, next) => {
  try {
    const documents = await documentsRepository.getDocuments();
    return res.status(200).json({
      status: 'success',
      data: { documents },
    });
  } catch (error) {
    return next(error);
  }
};

export const getDocumentById = async (req, res, next) => {
  try {
    const document = await documentsRepository.getDocumentById(req.params.id);
    const filePath = path.resolve(process.cwd(), 'uploads/documents', document.filename);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${document.original_name}"`);
    return res.sendFile(filePath);
  } catch (error) {
    return next(error);
  }
};

export const deleteDocumentById = async (req, res, next) => {
  try {
    const deleted = await documentsRepository.deleteDocumentById(req.params.id);
    const filePath = path.resolve(process.cwd(), 'uploads/documents', deleted.filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.status(200).json({
      status: 'success',
      message: 'Dokumen berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};