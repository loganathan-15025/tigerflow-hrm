import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Drawer } from '../../common/Modal';
import { MOCK_ATS_JOBS, MOCK_ATS_CANDIDATES } from '../../../data/mockData';
import { Briefcase, Users, Star, Plus, Eye, ArrowRight, CheckCircle2 } from 'lucide-react';

export function ATSBoard() {
  const { addToast } = useApp();
  const [candidates, setCandidates] = useState(MOCK_ATS_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

  const moveCandidateStage = (candId, nextStage) => {
    setCandidates(prev => prev.map(c => c.id === candId ? { ...c, stage: nextStage } : c));
    addToast(`Moved candidate to ${nextStage} stage`, 'success', 'ATS Pipeline Updated');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* ATS Header */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Recruitment & Candidate ATS</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Track job applications, hiring pipeline, interview stages, and offers.
          </p>
        </div>

        <Button variant="primary" size="md" icon={Plus} onClick={() => addToast('Opening Create Job Posting form...', 'info')}>
          Post New Job Opening
        </Button>
      </div>

      {/* Open Positions Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {MOCK_ATS_JOBS.map(job => (
          <div key={job.id} className="pf-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
              <Badge status={job.status} />
              <span style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>{job.id}</span>
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{job.title}</h3>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{job.department} • {job.location}</div>
            <div style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--primary-600)' }}>{job.candidatesCount} active candidates</div>
          </div>
        ))}
      </div>

      {/* Candidate Pipeline Kanban Board */}
      <div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          APPLICANT PIPELINE KANBAN BOARD
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'flex-start' }}>
          {stages.map(stage => {
            const stageCandidates = candidates.filter(c => c.stage === stage);
            return (
              <div
                key={stage}
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.85rem',
                  border: '1px solid var(--border-color)',
                  minHeight: '380px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', paddingBottom: '0.4rem', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{stage}</span>
                  <span className="pf-badge pf-badge-slate">{stageCandidates.length}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {stageCandidates.map(c => (
                    <div
                      key={c.id}
                      className="pf-card"
                      style={{ padding: '0.85rem', cursor: 'pointer' }}
                      onClick={() => { setSelectedCandidate(c); setIsDrawerOpen(true); }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{c.name}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--amber-600)' }}>
                          <Star size={12} fill="var(--amber-600)" /> {c.rating}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{c.role}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{c.experience} exp</span>
                        <span>{c.expectedCtc}</span>
                      </div>

                      {/* Advance Stage Buttons */}
                      <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.65rem' }} onClick={e => e.stopPropagation()}>
                        {stage !== 'Hired' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full"
                            style={{ fontSize: '11px', padding: '2px 4px' }}
                            onClick={() => {
                              const nextIdx = stages.indexOf(stage) + 1;
                              if (nextIdx < stages.length) moveCandidateStage(c.id, stages[nextIdx]);
                            }}
                          >
                            Advance Stage →
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Candidate Profile Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={`Candidate Profile - ${selectedCandidate?.name || ''}`}
        size="lg"
      >
        {selectedCandidate && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>{selectedCandidate.name}</h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--primary-600)', fontWeight: 600 }}>{selectedCandidate.role}</div>
              </div>
              <Badge status={selectedCandidate.stage} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem', backgroundColor: 'var(--bg-surface-subtle)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
              <div><strong>Current Company:</strong> {selectedCandidate.currentCompany}</div>
              <div><strong>Total Experience:</strong> {selectedCandidate.experience}</div>
              <div><strong>Expected CTC:</strong> {selectedCandidate.expectedCtc}</div>
              <div><strong>Evaluation Score:</strong> {selectedCandidate.rating} / 5.0</div>
            </div>

            <div className="pf-card">
              <h4 style={{ marginBottom: '0.5rem' }}>Interview Feedback Notes</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Strong analytical skills, solid experience with React micro-frontends and state design. Cleared technical round with 4.8 rating from Priya Sharma.
              </p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
