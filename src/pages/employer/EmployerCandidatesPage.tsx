import React, { useMemo, useState } from 'react';
import {
  ArrowDownWideNarrow,
  Briefcase,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  UserCheck,
  Users,
  Video,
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
import { FormField, inputBaseClass } from '../../components/ui/FormField';
import { InterviewAnalysisReport } from '../../components/interview/InterviewAnalysisReport';

type CandidateSortKey = 'match_desc' | 'match_asc' | 'date_desc' | 'name_asc';

const SORT_OPTIONS: { value: CandidateSortKey; label: string }[] = [
  { value: 'match_desc', label: 'Eşleşme Puanı: Yüksekten Düşüğe' },
  { value: 'match_asc', label: 'Eşleşme Puanı: Düşükten Yükseğe' },
  { value: 'date_desc', label: 'Başvuru Tarihi: En Yeni' },
  { value: 'name_asc', label: 'Ad Soyad: A → Z' },
];

function statusBadgeVariant(status: CandidateStatus): BadgeVariant {
  switch (status) {
    case 'Yeni başvuranlar':
      return 'accent';
    case 'İnceleniyor':
      return 'primary';
    case 'Mülakata davet edilenler':
      return 'warning';
    case 'Mülakata katılanlar':
      return 'primary';
    case 'Değerlendirilenler':
      return 'neutral';
    case 'Olumlu':
      return 'success';
    case 'Olumsuz':
      return 'danger';
  }
}

export const EmployerCandidatesPage: React.FC = () => {
  const {
    state,
    updateCandidateStatus,
    updateCandidateCv,
    requestHrLiveInterview,
  } = useApp();

  const [selectedStatus, setSelectedStatus] = useState<'Tümü' | CandidateStatus>(
    'Tümü'
  );
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<CandidateSortKey>('match_desc');

  const [profileCandidateId, setProfileCandidateId] = useState<string | null>(
    null
  );
  const [reportCandidateId, setReportCandidateId] = useState<string | null>(
    null
  );
  const [cvCandidateId, setCvCandidateId] = useState<string | null>(null);
  const [hrRequestCandidate, setHrRequestCandidate] =
    useState<CandidateRecord | null>(null);
  const [hrRepName, setHrRepName] = useState(
    'Selin Demir — İnsan Kaynakları Uzmanı'
  );
  const [hrNote, setHrNote] = useState('');
  const [hrFormError, setHrFormError] = useState('');

  const appliedCandidates = useMemo(
    () => state.candidates.filter((c) => c.applied),
    [state.candidates]
  );

  const employerJobs = useMemo(
    () => state.jobs.filter((j) => j.isOwnedByCurrentEmployer),
    [state.jobs]
  );

  const filteredAndSortedCandidates = useMemo(() => {
    const filtered = appliedCandidates.filter((c) => {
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

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'match_desc':
          return b.match.overall - a.match.overall;
        case 'match_asc':
          return a.match.overall - b.match.overall;
        case 'date_desc':
          return (b.appliedAt || '').localeCompare(a.appliedAt || '');
        case 'name_asc':
          return a.fullName.localeCompare(b.fullName, 'tr');
      }
    });
  }, [appliedCandidates, selectedStatus, selectedJobId, searchQuery, sortBy]);

  const statusCounts = useMemo(() => {
    const map: Record<string, number> = { Tümü: appliedCandidates.length };
    CANDIDATE_STATUSES.forEach((st) => {
      map[st] = appliedCandidates.filter((c) => c.status === st).length;
    });
    return map;
  }, [appliedCandidates]);

  const profileCandidate = state.candidates.find(
    (c) => c.id === profileCandidateId
  );
  const reportCandidate = state.candidates.find(
    (c) => c.id === reportCandidateId
  );
  const cvCandidate = state.candidates.find((c) => c.id === cvCandidateId);

  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || '';

  const handleOpenHrRequest = (cand: CandidateRecord) => {
    setHrRequestCandidate(cand);
    setHrFormError('');
    setHrNote('');
  };

  const handleSubmitHrRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hrRequestCandidate) return;
    if (hrRepName.trim().length < 2) {
      setHrFormError('Lütfen İK temsilcisi adını girin.');
      return;
    }
    requestHrLiveInterview(hrRequestCandidate.id, {
      hrRepresentative: hrRepName.trim(),
      scheduledNote: hrNote.trim() || undefined,
      positionTitle: hrRequestCandidate.targetJobTitle,
    });
    setHrRequestCandidate(null);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#1F2924]">Adaylarım</h1>
        <p className="text-sm text-[#5F6D66]">
          Adaylar varsayılan olarak pozisyonla eşleşme puanına göre en yüksekten
          en düşüğe sıralanır. AI mülakat analiz raporlarını inceleyebilir ve
          canlı İK mülakatı talep edebilirsiniz.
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
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-[#1F2924] border-[#DCECE2] hover:border-[#15803D] hover:text-[#14532D]'
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  active
                    ? 'bg-white text-[#15803D]'
                    : 'bg-[#ECFDF3] text-[#14532D]'
                }`}
              >
                {statusCounts[status] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search, Job Filter & Sort Controls */}
      <Card padding="sm" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="relative lg:col-span-5">
            <Search className="w-4 h-4 text-[#5F6D66] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Aday adı, pozisyon veya teknik beceri ara..."
              className={`${inputBaseClass} pl-10`}
            />
          </div>

          <div className="lg:col-span-3">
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

          <div className="lg:col-span-4">
            <div className="relative">
              <ArrowDownWideNarrow className="w-4 h-4 text-[#15803D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Aday listesi sıralama ölçütü"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as CandidateSortKey)}
                className={`${inputBaseClass} pl-10 font-semibold`}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Sort Indicator Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DCECE2] text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#5F6D66] font-medium">Aktif Sıralama:</span>
            <Badge
              variant={sortBy === 'match_desc' ? 'primary' : 'warning'}
              dot
            >
              {activeSortLabel}
            </Badge>
            <span className="text-[#5F6D66]">
              ({filteredAndSortedCandidates.length} aday listeleniyor)
            </span>
          </div>

          {sortBy !== 'match_desc' && (
            <button
              type="button"
              onClick={() => setSortBy('match_desc')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Varsayılana Dön (Eşleşme Puanı: Yüksek → Düşük)
            </button>
          )}
        </div>
      </Card>

      {/* Candidates List */}
      {filteredAndSortedCandidates.length === 0 ? (
        <EmptyState
          icon={<Users className="w-6 h-6" />}
          title="Bu aşamada aday bulunmuyor"
          description="Filtreleri değiştirerek diğer adayları görüntüleyebilir veya Eşleşmelerim ekranından uygun adayları davet edebilirsiniz."
        />
      ) : (
        <div className="space-y-3">
          {filteredAndSortedCandidates.map((cand) => (
            <Card key={cand.id} padding="md" hoverable>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  {/* Prominent Match Score Box */}
                  <div className="px-3 py-2 rounded-2xl bg-[#ECFDF3] border border-[#BBE9CE] text-center shrink-0 min-w-[74px]">
                    <div className="text-lg font-bold text-[#15803D] leading-none tabular-nums">
                      {cand.match.overall}
                      <span className="text-[11px] font-semibold text-[#4B5851]">
                        /100
                      </span>
                    </div>
                    <div className="text-[10px] font-bold text-[#14532D] mt-1">
                      Eşleşme
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-[#1F2924]">
                        {cand.fullName}
                      </h2>
                      <Badge variant={statusBadgeVariant(cand.status)} dot>
                        {cand.status}
                      </Badge>
                      {cand.interviewResult && (
                        <Badge variant="success">
                          AI Mülakat: {cand.interviewResult.sampleScore}/100
                        </Badge>
                      )}
                      {cand.hrInterviewRequested && (
                        <Badge variant="accent">İK Canlı Daveti Aktif</Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5F6D66]">
                      <span className="font-semibold text-[#1F2924]">
                        {cand.targetJobTitle}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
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
                          className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#DCECE2] text-[11px] font-medium text-[#4B5851]"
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
                    className="rounded-xl border border-[#DCECE2] bg-[#FFFDF8] px-3 py-1.5 text-xs font-semibold text-[#1F2924]"
                  >
                    {CANDIDATE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {cand.interviewResult && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setReportCandidateId(cand.id)}
                      leftIcon={<ClipboardCheck className="w-3.5 h-3.5" />}
                    >
                      AI Raporu
                    </Button>
                  )}

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenHrRequest(cand)}
                    leftIcon={<Video className="w-3.5 h-3.5" />}
                  >
                    {cand.hrInterviewRequested
                      ? 'İK Daveti Gönderildi'
                      : 'İK Canlı Mülakat'}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setProfileCandidateId(cand.id)}
                    leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                  >
                    Profil
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCvCandidateId(cand.id)}
                    leftIcon={<FileText className="w-3.5 h-3.5" />}
                  >
                    CV
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* AI Interview Analysis Report Modal for Employer/HR */}
      <Modal
        isOpen={Boolean(reportCandidate?.interviewResult)}
        onClose={() => setReportCandidateId(null)}
        title={`${reportCandidate?.fullName || ''} — AI Mülakat Analiz Raporu`}
        subtitle={reportCandidate?.targetJobTitle}
        maxWidth="2xl"
        footer={
          <Button variant="primary" onClick={() => setReportCandidateId(null)}>
            Kapat
          </Button>
        }
      >
        {reportCandidate?.interviewResult && (
          <InterviewAnalysisReport
            result={reportCandidate.interviewResult}
            viewerRole="employer"
            candidateName={reportCandidate.fullName}
            compact
          />
        )}
      </Modal>

      {/* Request HR Live Interview Modal */}
      <Modal
        isOpen={Boolean(hrRequestCandidate)}
        onClose={() => setHrRequestCandidate(null)}
        title="İK ile Canlı Mülakat Talep Et"
        subtitle={
          hrRequestCandidate
            ? `${hrRequestCandidate.fullName} • Pozisyon otomatik aktarılır`
            : ''
        }
        maxWidth="md"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setHrRequestCandidate(null)}
            >
              Vazgeç
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmitHrRequest}
              leftIcon={<Video className="w-4 h-4" />}
            >
              Canlı İK Mülakatını Başlat / Gönder
            </Button>
          </>
        }
      >
        {hrRequestCandidate && (
          <form onSubmit={handleSubmitHrRequest} className="space-y-4" noValidate>
            <div className="p-3.5 rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] text-xs space-y-1">
              <p className="font-bold text-[#14532D]">
                Otomatik Doldurulacak Pozisyon: {hrRequestCandidate.targetJobTitle}
              </p>
              <p className="text-[#37433D]">
                Aday mülakat ekranını açtığında bu pozisyon ve ilan açıklaması
                otomatik olarak doldurulacak; KVKK, açık rıza ve anlık fotoğraf
                adımlarının ardından canlı İK görüşmesine geçecektir.
              </p>
            </div>

            <FormField
              label="Görüşmeyi Yürütecek İK Temsilcisi"
              htmlFor="hr-rep-name"
              required
              error={hrFormError}
            >
              <input
                id="hr-rep-name"
                type="text"
                value={hrRepName}
                onChange={(e) => {
                  setHrRepName(e.target.value);
                  if (hrFormError) setHrFormError('');
                }}
                placeholder="Örn. Selin Demir — İK Uzmanı"
                className={inputBaseClass}
              />
            </FormField>

            <FormField
              label="Adaya Kısa Not (İsteğe bağlı)"
              htmlFor="hr-request-note"
            >
              <textarea
                id="hr-request-note"
                rows={3}
                value={hrNote}
                onChange={(e) => setHrNote(e.target.value)}
                placeholder="Örn. 20 dakikalık teknik ve kültür uyumu ön görüşmesi yapılacaktır."
                className={inputBaseClass}
              />
            </FormField>
          </form>
        )}
      </Modal>

      {/* Candidate Full Profile Modal */}
      <Modal
        isOpen={Boolean(profileCandidate)}
        onClose={() => setProfileCandidateId(null)}
        title={profileCandidate?.fullName || 'Aday Profili'}
        subtitle={profileCandidate?.targetJobTitle}
        maxWidth="lg"
        footer={
          <>
            {profileCandidate?.interviewResult && (
              <Button
                variant="secondary"
                onClick={() => {
                  const id = profileCandidate.id;
                  setProfileCandidateId(null);
                  setReportCandidateId(id);
                }}
                leftIcon={<ClipboardCheck className="w-4 h-4" />}
              >
                AI Mülakat Raporunu Gör
              </Button>
            )}
            {profileCandidate && (
              <Button
                variant="outline"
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
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
              <div className="space-y-1 text-xs text-[#4B5851]">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>{profileCandidate.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>{profileCandidate.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>{profileCandidate.city}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-[#5F6D66]">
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
                  className="rounded-xl border border-[#DCECE2] bg-white px-3 py-2 text-xs font-semibold text-[#1F2924]"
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
              <div className="p-3.5 rounded-xl bg-white border border-[#DCECE2] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#1F2924]">
                  <GraduationCap className="w-4 h-4 text-[#15803D]" />
                  Eğitim
                </div>
                <p className="text-[#4B5851]">
                  {profileCandidate.educationSummary}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#DCECE2] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#1F2924]">
                  <Briefcase className="w-4 h-4 text-[#15803D]" />
                  Deneyim
                </div>
                <p className="text-[#4B5851]">
                  {profileCandidate.experienceSummary}
                </p>
              </div>
            </div>

            {/* Match Breakdown */}
            <div className="p-4 rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1F2924]">
                  Pozisyon Eşleşme Özeti
                </span>
                <Badge variant="primary">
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
              <p className="text-xs font-bold text-[#1F2924]">
                Teknik Beceriler ve Yetkinlikler
              </p>
              <div className="flex flex-wrap gap-1.5">
                {profileCandidate.technicalSkills.map((s) => (
                  <Badge key={s} variant="primary">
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
