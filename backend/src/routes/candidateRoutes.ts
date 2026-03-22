import { Router, Request, Response, NextFunction } from 'express';
import { upload } from '../middleware/upload';
import {
  addCandidate,
  getCandidates,
  getCandidate,
  downloadCv,
} from '../controllers/candidateController';
import multer from 'multer';

const router = Router();

/**
 * Middleware wrapper to handle multer errors (file type, size) and return
 * a proper 400 response instead of letting them bubble up as 500s.
 */
function handleUpload(req: Request, res: Response, next: NextFunction): void {
  const uploadSingle = upload.single('cv');
  uploadSingle(req, res, (err: any) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
        return;
      }
      res.status(400).json({ error: err.message });
      return;
    }
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    next();
  });
}

router.post('/', handleUpload, addCandidate);
router.get('/', getCandidates);
router.get('/:id', getCandidate);
router.get('/:id/cv', downloadCv);

export default router;
