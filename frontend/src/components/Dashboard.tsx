import React, { useEffect, useState, useCallback } from 'react';
import { Candidate } from '../types/Candidate';
import { getCandidates } from '../services/candidateService';
import AddCandidateForm from './AddCandidateForm';

export default function Dashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchCandidates = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await getCandidates();
      setCandidates(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load candidates.';
      setLoadError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  function handleCandidateAdded() {
    setShowForm(false);
    fetchCandidates();
  }

  function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>LTI - Talent Tracking System</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Candidate
        </button>
      </header>

      {showForm && (
        <AddCandidateForm
          onCandidateAdded={handleCandidateAdded}
          onCancel={() => setShowForm(false)}
        />
      )}

      <main className="dashboard-content">
        {isLoading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading candidates...</p>
          </div>
        )}

        {loadError && !isLoading && (
          <div className="alert alert-error">
            {loadError}
            <button className="btn btn-secondary btn-sm" onClick={fetchCandidates}>
              Retry
            </button>
          </div>
        )}

        {!isLoading && !loadError && candidates.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">👤</div>
            <h2>No candidates yet</h2>
            <p>Get started by adding your first candidate.</p>
            <button
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              + Add Candidate
            </button>
          </div>
        )}

        {!isLoading && !loadError && candidates.length > 0 && (
          <div className="table-wrapper">
            <table className="candidates-table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Education</th>
                  <th>Experience</th>
                  <th>Date Added</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate) => (
                  <tr key={candidate.id}>
                    <td>{candidate.firstName}</td>
                    <td>{candidate.lastName}</td>
                    <td>{candidate.email}</td>
                    <td>{candidate.phone || '—'}</td>
                    <td className="cell-truncate" title={candidate.education || ''}>
                      {candidate.education || '—'}
                    </td>
                    <td className="cell-truncate" title={candidate.experience || ''}>
                      {candidate.experience || '—'}
                    </td>
                    <td>{formatDate(candidate.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
