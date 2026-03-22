import prisma from '../index';

interface CreateCandidateData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: string;
  experience?: string;
  cvFileName?: string;
  cvFileData?: Buffer;
}

// Fields to exclude cvFileData from query results for performance
const candidateSelectWithoutCv = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  address: true,
  education: true,
  experience: true,
  cvFileName: true,
  createdAt: true,
  updatedAt: true,
};

export async function createCandidate(data: CreateCandidateData) {
  const candidate = await prisma.candidate.create({
    data,
    select: candidateSelectWithoutCv,
  });
  return candidate;
}

export async function getAllCandidates() {
  const candidates = await prisma.candidate.findMany({
    select: candidateSelectWithoutCv,
    orderBy: { createdAt: 'desc' },
  });
  return candidates;
}

export async function getCandidateById(id: number) {
  const candidate = await prisma.candidate.findUnique({
    where: { id },
    select: candidateSelectWithoutCv,
  });
  return candidate;
}

export async function getCandidateCv(id: number) {
  const candidate = await prisma.candidate.findUnique({
    where: { id },
    select: {
      cvFileName: true,
      cvFileData: true,
    },
  });
  return candidate;
}
