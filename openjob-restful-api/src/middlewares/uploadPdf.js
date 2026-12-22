import fs from 'fs';
import path from 'path';
import multer from 'multer';
import InvariantError from '../exceptions/invariantError.js';

const uploadDir = path.resolve(process.cwd(), 'uploads/documents');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}.pdf`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new InvariantError('File is required and must be a valid PDF'), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter,
});

const uploadPdfMiddleware = (req, res, next) => {
  const singleUpload = upload.single('document');
  singleUpload(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        return next(new InvariantError(err.message));
      }
      return next(err);
    }
    if (!req.file) {
      return next(new InvariantError('File is required'));
    }
    return next();
  });
};

export default uploadPdfMiddleware;