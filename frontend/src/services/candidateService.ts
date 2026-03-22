import { Candidate, CandidateFormData } from '../types/Candidate';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3010';

export async function getCandidates(): Promise<Candidate[]> {
  const response = await fetch(`${API_BASE_URL}/api/candidates`);
  if (!response.ok) {
    throw new Error(`Failed to fetch candidates: ${response.statusText}`);
  }
  return response.json();
}

export async function addCandidate(data: CandidateFormData): Promise<Candidate> {
  const formData = new FormData();
  formData.append('firstName', data.firstName);
  formData.append('lastName', data.lastName);
  formData.append('email', data.email);

  if (data.phone) {
    formData.append('phone', data.phone);
  }
  if (data.address) {
    formData.append('address', data.address);
  }
  if (data.education) {
    formData.append('education', data.education);
  }
  if (data.experience) {
    formData.append('experience', data.experience);
  }
  if (data.cv) {
    formData.append('cv', data.cv);
  }

  const response = await fetch(`${API_BASE_URL}/api/candidates`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(errorBody.error || 'Failed to add candidate');
  }

  return response.json();
}
