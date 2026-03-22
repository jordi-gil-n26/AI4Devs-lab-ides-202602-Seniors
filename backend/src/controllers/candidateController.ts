import { Request, Response } from 'express';
import * as candidateService from '../services/candidateService';

/**
 * Validates that a string looks like a valid email address.
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * @swagger
 * /api/candidates:
 *   post:
 *     summary: Create a new candidate
 *     description: Creates a new candidate record. Accepts multipart/form-data for optional CV file upload.
 *     tags:
 *       - Candidates
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *             properties:
 *               firstName:
 *                 type: string
 *                 description: Candidate's first name
 *               lastName:
 *                 type: string
 *                 description: Candidate's last name
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Candidate's email address (must be unique)
 *               phone:
 *                 type: string
 *                 description: Candidate's phone number
 *               address:
 *                 type: string
 *                 description: Candidate's address
 *               education:
 *                 type: string
 *                 description: Candidate's education history
 *               experience:
 *                 type: string
 *                 description: Candidate's work experience
 *               cv:
 *                 type: string
 *                 format: binary
 *                 description: CV file (PDF or DOCX, max 5MB)
 *     responses:
 *       201:
 *         description: Candidate created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Candidate'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
export async function addCandidate(req: Request, res: Response): Promise<void> {
  try {
    const { firstName, lastName, email, phone, address, education, experience } = req.body;

    // Validate required fields
    const errors: string[] = [];
    if (!firstName || (typeof firstName === 'string' && firstName.trim().length === 0)) {
      errors.push('firstName is required');
    }
    if (!lastName || (typeof lastName === 'string' && lastName.trim().length === 0)) {
      errors.push('lastName is required');
    }
    if (!email || (typeof email === 'string' && email.trim().length === 0)) {
      errors.push('email is required');
    } else if (!isValidEmail(email)) {
      errors.push('email must be a valid email address');
    }

    if (errors.length > 0) {
      res.status(400).json({ error: errors.join('. ') });
      return;
    }

    // Build candidate data
    const candidateData: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      address?: string;
      education?: string;
      experience?: string;
      cvFileName?: string;
      cvFileData?: Buffer;
    } = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || undefined,
      address: address?.trim() || undefined,
      education: education?.trim() || undefined,
      experience: experience?.trim() || undefined,
    };

    // Handle CV file upload
    const file = req.file;
    if (file) {
      candidateData.cvFileName = file.originalname;
      candidateData.cvFileData = file.buffer;
    }

    const candidate = await candidateService.createCandidate(candidateData);
    res.status(201).json(candidate);
  } catch (error: any) {
    // Handle Prisma unique constraint violation
    if (error.code === 'P2002') {
      res.status(400).json({ error: 'A candidate with this email already exists' });
      return;
    }
    console.error('Error creating candidate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * @swagger
 * /api/candidates:
 *   get:
 *     summary: Get all candidates
 *     description: Returns a list of all candidates. CV file data is excluded from the response for performance.
 *     tags:
 *       - Candidates
 *     responses:
 *       200:
 *         description: A list of candidates
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Candidate'
 */
export async function getCandidates(_req: Request, res: Response): Promise<void> {
  try {
    const candidates = await candidateService.getAllCandidates();
    res.status(200).json(candidates);
  } catch (error) {
    console.error('Error fetching candidates:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * @swagger
 * /api/candidates/{id}:
 *   get:
 *     summary: Get a candidate by ID
 *     description: Returns a single candidate by their ID. CV file data is excluded from the response.
 *     tags:
 *       - Candidates
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The candidate ID
 *     responses:
 *       200:
 *         description: The candidate data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Candidate'
 *       404:
 *         description: Candidate not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
export async function getCandidate(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid candidate ID' });
      return;
    }

    const candidate = await candidateService.getCandidateById(id);
    if (!candidate) {
      res.status(404).json({ error: 'Candidate not found' });
      return;
    }

    res.status(200).json(candidate);
  } catch (error) {
    console.error('Error fetching candidate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * @swagger
 * /api/candidates/{id}/cv:
 *   get:
 *     summary: Download a candidate's CV
 *     description: Returns the candidate's CV file as a download.
 *     tags:
 *       - Candidates
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The candidate ID
 *     responses:
 *       200:
 *         description: The CV file
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Candidate or CV not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
export async function downloadCv(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid candidate ID' });
      return;
    }

    const candidate = await candidateService.getCandidateCv(id);
    if (!candidate) {
      res.status(404).json({ error: 'Candidate not found' });
      return;
    }

    if (!candidate.cvFileData || !candidate.cvFileName) {
      res.status(404).json({ error: 'CV not found for this candidate' });
      return;
    }

    // Determine content type from file extension
    const fileName = candidate.cvFileName;
    let contentType = 'application/octet-stream';
    if (fileName.toLowerCase().endsWith('.pdf')) {
      contentType = 'application/pdf';
    } else if (fileName.toLowerCase().endsWith('.docx')) {
      contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    }

    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('Content-Type', contentType);
    res.send(candidate.cvFileData);
  } catch (error) {
    console.error('Error downloading CV:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
