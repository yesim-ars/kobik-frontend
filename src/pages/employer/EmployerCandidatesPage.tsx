import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CandidateRecord, CandidateStatus } from '../../types';
import { CANDIDATE_STATUSES } from '../../data/demoData';
import { Card } from '../../components/ui/Card';
import { Badge, BadgeVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { ScoreBar } from '../../components/ui/ScoreBar';
import { CvPreviewModal } from '../../components/ui/CvPreviewModal';
import { EmptyState } from '../../components/ui/EmptyState';
import { inputBaseClass } from '../../components/ui/FormField';

function statusBadgeVariant(status: CandidateStatus): BadgeVariant {
  switch (status) {
    case 'Yeni başvuranlar':
      return 'pink';
    case 'İnceleniyor':
      return 'violet';
    case 'Mülakata davet edilenler':
      return 'warning';
    case 'Mülakata katılanlar':
      return 'violet';
    case 'Değerlendirilenler':
      return 'neutral';
    case 'Olumlu':
      return 'success';
    case 'Olumsuz':
      return 'danger';
  }
}

export const EmployerCandidatesPage: React.FC = () => {
  const { state, updateCandidateStatus, updateCandidateCv } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<'Tümü' | CandidateStatus>(
    'Tümü'
  );
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [profileCandidateId, setProfileCandidateId] = useState<string | null>(
    null
  );
  const [cvCandidateId, setCvCandidateId] = useState<string | null>(null);

  const appliedCandidates = useMemo(
    () => state.candidates.filter((c) => c.applied),
    [state.candidates]
  );

  const employerJobs = useMemo(
    () => state.jobs.filter((j) => j.isOwnedByCurrentEmployer),
    [state.jobs]
  );

  const filteredCandidates = useMemo(() => {
    return appliedCandidates.filter((c) => {
      const matchesStatus =
        selectedStatus === 'Tümü' || c.status === selectedStatus;
      const matchesJob =
        selectedJobId === 'all' || c.targetJobId === selectedJobId;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.targetJobTitle.toLowerCase().includes(q) ||
        c.technicalSkills.some((s) => s.toLowerCase().includes(q));
      return matchesStatus && matchesJob && matchesSearch;
    });
  }, [appliedCandidates, selectedStatus, selectedJobId, searchQuery]);

  const statusCounts = useMemo(() => {
    const map: Record<string, number> = { Tümü: appliedCandidates.length };
    CANDIDATE_STATUSES.forEach((st) => {
      map[st] = appliedCandidates.filter((c) => c.status === st).length;
    });
    return map;
  }, [appliedCandidates]);

  const profileCandidate: CandidateRecord | undefined = state.candidates.find(
    (c) => c.id === profileCandidateId
  );
  const cvCandidate: CandidateRecord | undefined = state.candidates.find(
    (c) => c.id === cvCandidateId
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">Adaylarım</h1>
        <p className="text-sm text-[#85818D] mt-1">
          Tüm başvuruları aşamalarına göre filtreleyin, aday profillerini ve
          CV’lerini tek alanda yönetin.
        </p>
      </div>

      {/* Status Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {(['Tümü', ...CANDIDATE_STATUSES] as const).map((status) => {
          const active = selectedStatus === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                active
                  ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                  : 'bg-white text-[#292633] border-[#E7E2F0] hover:border-[#6C4AB6] hover:text-[#6C4AB6]'
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6]'
                }`}
              >
                {statusCounts[status] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Job Filter */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Aday adı, pozisyon veya teknik beceri ara..."
              className={`${inputBaseClass} pl-10`}
            />
          </div>
          <div className="sm:w-64">
            <select
              aria-label="İlana göre filtrele"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className={inputBaseClass}
            >
              <option value="all">Tüm İlanlar</option>
              {employerJobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Candidates Table / Cards */}
      {filteredCandidates.length === 0 ? (
        <EmptyState
          icon={<Users className="w-6 h-6" />}
          title="Bu aşamada aday bulunmuyor"
          description="Filtreleri değiştirerek diğer adayları görüntüleyebilir veya Eşleşmelerim ekranından uygun adayları davet edebilirsiniz."
        />
      ) : (
        <div className="space-y-3">
          {filteredCandidates.map((cand) => (
            <Card key={cand.id} padding="md" hoverable>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <div className="w-11 h-11 rounded-2xl bg-[#EEE8FA] text-[#6C4AB6] font-bold text-sm flex items-center justify-center shrink-0 overflow-hidden border border-[#DFD5F5]">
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

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-[#292633]">
                        {cand.fullName}
                      </h2>
                      <Badge variant={statusBadgeVariant(cand.status)} dot>
                        {cand.status}
                      </Badge>
                      <Badge variant="violet">
                        Eşleşme: {cand.match.overall}/100
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#85818D]">
                      <span className="font-semibold text-[#292633]">
                        {cand.targetJobTitle}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {cand.city}
                      </span>
                      {cand.appliedAt && (
                        <span>Başvuru: {cand.appliedAt}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {cand.technicalSkills.slice(0, 5).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#E7E2F0] text-[11px] font-medium text-[#5B5766]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`${cand.fullName} durumunu değiştir`}
                    value={cand.status}
                    onChange={(e) =>
                      updateCandidateStatus(
                        cand.id,
                        e.target.value as CandidateStatus
                      )
                    }
                    className="rounded-xl border border-[#E7E2F0] bg-[#FFFDF8] px-3 py-1.5 text-xs font-semibold text-[#292633]"
                  >
                    {CANDIDATE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setProfileCandidateId(cand.id)}
                    leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                  >
                    Profili Gör
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCvCandidateId(cand.id)}
                    leftIcon={<FileText className="w-3.5 h-3.5" />}
                  >
                    CV ({cand.cvFile.type.toUpperCase()})
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Candidate Full Profile Modal */}
      <Modal
        isOpen={Boolean(profileCandidate)}
        onClose={() => setProfileCandidateId(null)}
        title={profileCandidate?.fullName || 'Aday Profili'}
        subtitle={profileCandidate?.targetJobTitle}
        maxWidth="lg"
        footer={
          <>
            {profileCandidate && (
              <Button
                variant="secondary"
                onClick={() => {
                  const id = profileCandidate.id;
                  setProfileCandidateId(null);
                  setCvCandidateId(id);
                }}
                leftIcon={<FileText className="w-4 h-4" />}
              >
                CV Görüntüle / Yükle
              </Button>
            )}
            <Button
              variant="primary"
              onClick={() => setProfileCandidateId(null)}
            >
              Kapat
            </Button>
          </>
        }
      >
        {profileCandidate && (
          <div className="space-y-5">
            {/* Contact + Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
              <div className="space-y-1 text-xs text-[#5B5766]">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#6C4AB6]" />
                  <span>{profileCandidate.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#6C4AB6]" />
                  <span>{profileCandidate.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#6C4AB6]" />
                  <span>{profileCandidate.city}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-[#85818D]">
                  Süreç Aşaması
                </label>
                <select
                  value={profileCandidate.status}
                  onChange={(e) =>
                    updateCandidateStatus(
                      profileCandidate.id,
                      e.target.value as CandidateStatus
                    )
                  }
                  className="rounded-xl border border-[#E7E2F0] bg-white px-3 py-2 text-xs font-semibold text-[#292633]"
                >
                  {CANDIDATE_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Education & Experience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white border border-[#E7E2F0] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#292633]">
                  <GraduationCap className="w-4 h-4 text-[#6C4AB6]" />
                  Eğitim
                </div>
                <p className="text-[#5B5766]">
                  {profileCandidate.educationSummary}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#E7E2F0] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#292633]">
                  <Briefcase className="w-4 h-4 text-[#6C4AB6]" />
                  Deneyim
                </div>
                <p className="text-[#5B5766]">
                  {profileCandidate.experienceSummary}
                </p>
              </div>
            </div>

            {/* Match Breakdown */}
            <div className="p-4 rounded-xl bg-[#EEE8FA] border border-[#DFD5F5] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#292633]">
                  Örnek Eşleşme Özeti (Prototip)
                </span>
                <Badge variant="violet">
                  {profileCandidate.match.overall} / 100
                </Badge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <ScoreBar
                  label="Eğitim"
                  value={profileCandidate.match.education}
                  compact
                />
                <ScoreBar
                  label="Deneyim"
                  value={profileCandidate.match.experience}
                  compact
                />
                <ScoreBar
                  label="Teknik Beceriler"
                  value={profileCandidate.match.technicalSkills}
                  compact
                />
                <ScoreBar
                  label="Yetkinlikler"
                  value={profileCandidate.match.competencies}
                  compact
                />
              </div>
            </div>

            {/* Skills & Competencies */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#292633]">
                Teknik Beceriler ve Yetkinlikler
              </p>
              <div className="flex flex-wrap gap-1.5">
                {profileCandidate.technicalSkills.map((s) => (
                  <Badge key={s} variant="violet">
                    {s}
                  </Badge>
                ))}
                {profileCandidate.competencies.map((c) => (
                  <Badge key={c} variant="neutral">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* CV Preview & Upload Modal */}
      <CvPreviewModal
        isOpen={Boolean(cvCandidate)}
        onClose={() => setCvCandidateId(null)}
        ownerName={cvCandidate?.fullName || ''}
        cvFile={cvCandidate?.cvFile}
        canReplace
        onReplaceFile={(nextFile) => {
          if (cvCandidate) {
            updateCandidateCv(cvCandidate.id, nextFile);
          }
        }}
      />
    </div>
  );
};
