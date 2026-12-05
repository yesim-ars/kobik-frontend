import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Eye,
  FileText,
  GraduationCap,
  Send,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CandidateRecord } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DemoNotice } from '../../components/ui/DemoNotice';
import { ScoreBar } from '../../components/ui/ScoreBar';
import { Modal } from '../../components/ui/Modal';
import { CvPreviewModal } from '../../components/ui/CvPreviewModal';
import { EmptyState } from '../../components/ui/EmptyState';
import { inputBaseClass } from '../../components/ui/FormField';

export const EmployerMatchesPage: React.FC = () => {
  const { state, inviteMatchedCandidate } = useApp();
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [applicationScope, setApplicationScope] = useState<
    'all' | 'applied' | 'not_applied'
  >('all');
  const [detailCandidate, setDetailCandidate] =
    useState<CandidateRecord | null>(null);
  const [cvCandidate, setCvCandidate] = useState<CandidateRecord | null>(null);

  const employerJobs = useMemo(
    () => state.jobs.filter((j) => j.isOwnedByCurrentEmployer),
    [state.jobs]
  );

  const matchedCandidates = useMemo(() => {
    return state.candidates
      .filter((c) => {
        const matchesJob =
          selectedJobId === 'all' || c.targetJobId === selectedJobId;
        const matchesScope =
          applicationScope === 'all' ||
          (applicationScope === 'applied' && c.applied) ||
          (applicationScope === 'not_applied' && !c.applied);
        return matchesJob && matchesScope;
      })
      .sort((a, b) => b.match.overall - a.match.overall);
  }, [state.candidates, selectedJobId, applicationScope]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">Eşleşmelerim</h1>
        <p className="text-sm text-[#85818D] mt-1">
          İlanlarınıza başvuran ve henüz başvurmamış yüksek uyumlu adayları
          kriter bazlı puanlarıyla inceleyin.
        </p>
      </div>

      <DemoNotice
        title="Örnek Veri ile Eşleşme Önizlemesi"
        message="Bu ekrandaki 0–100 arası eşleşme puanları ve kriter dağılımları prototip aşamasında örnek verilerle gösterilmektedir. Gerçek yapay zeka (AI) analizi henüz aktif değildir."
      />

      {/* Filter Bar */}
      <Card padding="sm">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="md:w-72">
            <select
              aria-label="İlana göre filtrele"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className={inputBaseClass}
            >
              <option value="all">Tüm İş İlanlarım</option>
              {employerJobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Tüm Uygun Adaylar' },
                { id: 'applied', label: 'İlana Başvuranlar' },
                { id: 'not_applied', label: 'Henüz Başvurmamış Adaylar' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setApplicationScope(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  applicationScope === tab.id
                    ? 'bg-[#6C4AB6] text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6] hover:bg-[#E2D8F6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Candidate Match Cards */}
      {matchedCandidates.length === 0 ? (
        <EmptyState
          icon={<Sparkles className="w-6 h-6" />}
          title="Bu kriterlerde eşleşen aday bulunamadı"
          description="Farklı bir ilan veya başvuru filtresi seçerek diğer aday eşleşmelerini inceleyebilirsiniz."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {matchedCandidates.map((cand) => (
            <Card key={cand.id} padding="md" hoverable className="flex flex-col justify-between gap-4">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEE8FA] text-[#6C4AB6] font-bold text-sm flex items-center justify-center shrink-0 overflow-hidden border border-[#DFD5F5]">
                      {cand.avatarUrl ? (
                        <img
                          src={cand.avatarUrl}
                          alt={cand.fullName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        cand.avatarInitials
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-[#292633] truncate">
                        {cand.fullName}
                      </h2>
                      <p className="text-xs text-[#85818D] truncate">
                        {cand.targetJobTitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {cand.applied ? (
                          <Badge variant="violet" dot>
                            İlana Başvurdu
                          </Badge>
                        ) : (
                          <Badge variant="pink" dot>
                            Henüz Başvurmadı (Öneri)
                          </Badge>
                        )}
                        {cand.isDemoData && (
                          <Badge variant="neutral">Örnek Veri</Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Match Score Badge */}
                  <div className="px-3 py-2 rounded-xl bg-[#EEE8FA] border border-[#DFD5F5] text-center shrink-0">
                    <div className="text-lg font-bold text-[#6C4AB6] leading-none tabular-nums">
                      {cand.match.overall}
                      <span className="text-xs font-semibold">/100</span>
                    </div>
                    <div className="text-[10px] font-semibold text-[#5B5766] mt-1">
                      Eşleşme
                    </div>
                  </div>
                </div>

                {/* Education & Experience */}
                <div className="space-y-1.5 text-xs text-[#292633]">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>{cand.educationSummary}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>{cand.experienceSummary}</span>
                  </div>
                </div>

                {/* Criteria mini breakdown */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 p-3 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
                  <ScoreBar label="Eğitim" value={cand.match.education} compact />
                  <ScoreBar label="Deneyim" value={cand.match.experience} compact />
                  <ScoreBar
                    label="Teknik Beceriler"
                    value={cand.match.technicalSkills}
                    compact
                  />
                  <ScoreBar
                    label="Yetkinlikler"
                    value={cand.match.competencies}
                    compact
                  />
                </div>

                {/* Skills & Competencies */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap gap-1.5">
                    {cand.technicalSkills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-[#EEE8FA] text-[#6C4AB6] text-[11px] font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cand.competencies.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#E7E2F0] text-[#5B5766] text-[11px] font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[#E7E2F0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDetailCandidate(cand)}
                    leftIcon={<Eye className="w-3.5 h-3.5" />}
                  >
                    Eşleşme Detayı
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCvCandidate(cand)}
                    leftIcon={<FileText className="w-3.5 h-3.5" />}
                  >
                    CV Gör
                  </Button>
                </div>

                {cand.status === 'Mülakata davet edilenler' ? (
                  <Badge variant="success" dot>
                    <CheckCircle2 className="w-3 h-3" />
                    Mülakata Davet Edildi
                  </Badge>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => inviteMatchedCandidate(cand.id)}
                    leftIcon={<Send className="w-3.5 h-3.5" />}
                  >
                    Mülakata Davet Et
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Match Detail Modal */}
      <Modal
        isOpen={Boolean(detailCandidate)}
        onClose={() => setDetailCandidate(null)}
        title={`${detailCandidate?.fullName || ''} — Eşleşme Detayları`}
        subtitle={detailCandidate?.targetJobTitle}
        maxWidth="lg"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setDetailCandidate(null)}
            >
              Kapat
            </Button>
            {detailCandidate &&
              detailCandidate.status !== 'Mülakata davet edilenler' && (
                <Button
                  variant="primary"
                  onClick={() => {
                    inviteMatchedCandidate(detailCandidate.id);
                    setDetailCandidate(null);
                  }}
                  leftIcon={<Send className="w-4 h-4" />}
                >
                  Mülakata Davet Et
                </Button>
              )}
          </>
        }
      >
        {detailCandidate && (
          <div className="space-y-5">
            <DemoNotice compact />

            <div className="flex items-center justify-between p-4 rounded-xl bg-[#EEE8FA] border border-[#DFD5F5]">
              <div>
                <p className="text-xs font-semibold text-[#6C4AB6]">
                  Genel Eşleşme Puanı (Örnek)
                </p>
                <p className="text-sm text-[#292633] mt-1">
                  {detailCandidate.match.summary}
                </p>
              </div>
              <div className="text-3xl font-bold text-[#6C4AB6] tabular-nums pl-4 shrink-0">
                {detailCandidate.match.overall}
                <span className="text-sm">/100</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#292633]">
                Kriter Bazlı Değerlendirme
              </h3>
              <ScoreBar
                label="Eğitim Uyumu"
                value={detailCandidate.match.education}
              />
              <ScoreBar
                label="Deneyim Uyumu"
                value={detailCandidate.match.experience}
              />
              <ScoreBar
                label="Teknik Beceri Uyumu"
                value={detailCandidate.match.technicalSkills}
              />
              <ScoreBar
                label="Yetkinlik Uyumu"
                value={detailCandidate.match.competencies}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
                <p className="font-bold text-[#292633] mb-1">Eğitim Bilgisi</p>
                <p className="text-[#5B5766]">
                  {detailCandidate.educationSummary}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
                <p className="font-bold text-[#292633] mb-1">Deneyim Bilgisi</p>
                <p className="text-[#5B5766]">
                  {detailCandidate.experienceSummary}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* CV Preview */}
      <CvPreviewModal
        isOpen={Boolean(cvCandidate)}
        onClose={() => setCvCandidate(null)}
        ownerName={cvCandidate?.fullName || ''}
        cvFile={cvCandidate?.cvFile}
      />
    </div>
  );
};
