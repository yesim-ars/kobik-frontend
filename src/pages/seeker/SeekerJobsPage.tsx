import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FilePenLine,
  MapPin,
  Mic,
  RotateCcw,
  Search,
  Send,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { InterviewType, JobPosting } from '../../types';
import {
  CITIES,
  EXPERIENCE_LEVELS,
  SECTORS,
  WORK_MODELS,
} from '../../data/demoData';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { DemoNotice } from '../../components/ui/DemoNotice';
import { inputBaseClass } from '../../components/ui/FormField';

export const SeekerJobsPage: React.FC = () => {
  const { state, applyToJob } = useApp();
  const navigate = useNavigate();

  const [positionQuery, setPositionQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [sectorFilter, setSectorFilter] = useState('');
  const [expFilter, setExpFilter] = useState('');
  const [workModelFilter, setWorkModelFilter] = useState('');

  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [includeSimulation, setIncludeSimulation] = useState(false);
  const [chosenInterviewType, setChosenInterviewType] = useState<InterviewType>(
    'Canlı konuşma simülasyonu'
  );

  const activeJobs = useMemo(
    () => state.jobs.filter((j) => j.status === 'Yayında'),
    [state.jobs]
  );

  const appliedJobIds = useMemo(
    () => new Set(state.applications.map((a) => a.jobId)),
    [state.applications]
  );

  const filteredJobs = useMemo(() => {
    return activeJobs.filter((job) => {
      const q = positionQuery.trim().toLowerCase();
      const matchPos =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.technicalSkills.some((s) => s.toLowerCase().includes(q));
      const matchCity = !cityFilter || job.city === cityFilter;
      const matchSector = !sectorFilter || job.sector === sectorFilter;
      const matchExp = !expFilter || job.experienceLevel === expFilter;
      const matchWork = !workModelFilter || job.workModel === workModelFilter;
      return matchPos && matchCity && matchSector && matchExp && matchWork;
    });
  }, [
    activeJobs,
    positionQuery,
    cityFilter,
    sectorFilter,
    expFilter,
    workModelFilter,
  ]);

  const hasFilters = Boolean(
    positionQuery || cityFilter || sectorFilter || expFilter || workModelFilter
  );

  const clearFilters = () => {
    setPositionQuery('');
    setCityFilter('');
    setSectorFilter('');
    setExpFilter('');
    setWorkModelFilter('');
  };

  const openJobDetail = (job: JobPosting) => {
    setSelectedJob(job);
    setIncludeSimulation(false);
    setChosenInterviewType(
      job.defaultInterviewType || 'Canlı konuşma simülasyonu'
    );
  };

  const handleApply = (startNow: boolean) => {
    if (!selectedJob) return;
    const res = applyToJob(selectedJob.id, {
      withInterview: includeSimulation,
      interviewType: chosenInterviewType,
    });
    setSelectedJob(null);
    if (startNow && res?.interviewId) {
      navigate(`/is-arayan/mulakat-simulasyonu/${res.interviewId}`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">İş İlanları</h1>
        <p className="text-sm text-[#85818D] mt-1">
          KOBİ’lerin yayınladığı açık pozisyonları filtreleyin, detayları
          inceleyin ve başvurunuzu tamamlayın.
        </p>
      </div>

      {/* 5-Criteria Filter Bar */}
      <Card padding="md" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={positionQuery}
              onChange={(e) => setPositionQuery(e.target.value)}
              placeholder="Pozisyon, şirket veya beceri ara..."
              className={`${inputBaseClass} pl-10`}
            />
          </div>

          <select
            aria-label="Şehir filtresi"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className={inputBaseClass}
          >
            <option value="">Tüm Şehirler</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Sektör filtresi"
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className={inputBaseClass}
          >
            <option value="">Tüm Sektörler</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Deneyim seviyesi filtresi"
            value={expFilter}
            onChange={(e) => setExpFilter(e.target.value)}
            className={inputBaseClass}
          >
            <option value="">Tüm Deneyimler</option>
            {EXPERIENCE_LEVELS.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[#85818D] mr-1">
              Çalışma Şekli:
            </span>
            {(['', ...WORK_MODELS] as const).map((wm) => (
              <button
                key={wm || 'all'}
                type="button"
                onClick={() => setWorkModelFilter(wm)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  workModelFilter === wm
                    ? 'bg-[#6C4AB6] text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6] hover:bg-[#E2D8F6]'
                }`}
              >
                {wm || 'Tümü'}
              </button>
            ))}
          </div>

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Filtreleri Temizle
            </Button>
          )}
        </div>
      </Card>

      {/* Job Results */}
      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="w-6 h-6" />}
          title="Aramanıza uygun açık ilan bulunamadı"
          description="Filtreleri genişleterek diğer KOBİ pozisyonlarını görüntüleyebilirsiniz."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Tüm İlanları Göster
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJobs.map((job) => {
            const isApplied = appliedJobIds.has(job.id);
            return (
              <Card
                key={job.id}
                padding="md"
                hoverable
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#EEE8FA] text-[#6C4AB6] flex items-center justify-center shrink-0 overflow-hidden border border-[#DFD5F5]">
                        {job.companyLogo ? (
                          <img
                            src={job.companyLogo}
                            alt={job.companyName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Building2 className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[#292633] truncate">
                          {job.title}
                        </h2>
                        <p className="text-xs font-semibold text-[#6C4AB6] truncate">
                          {job.companyName}
                        </p>
                      </div>
                    </div>

                    {isApplied && (
                      <Badge variant="success" dot>
                        Başvuruldu
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#85818D]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#6C4AB6]" />
                      {job.city}
                    </span>
                    <Badge variant="violet">{job.workModel}</Badge>
                    <span>{job.experienceLevel}</span>
                    <span>• {job.sector}</span>
                  </div>

                  <p className="text-xs text-[#5B5766] line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {job.technicalSkills.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#E7E2F0] text-[11px] font-medium text-[#5B5766]"
                      >
                        {s}
                      </span>
                    ))}
                    {job.salaryRange && (
                      <span className="px-2 py-0.5 rounded-md bg-[#FDF0F5] border border-[#F4A6C1] text-[11px] font-semibold text-[#9E3D63]">
                        {job.salaryRange}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E7E2F0] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#85818D]">
                    <Calendar className="w-3.5 h-3.5" />
                    Son Başvuru: {job.deadline}
                  </span>
                  <Button
                    variant={isApplied ? 'outline' : 'primary'}
                    size="sm"
                    onClick={() => openJobDetail(job)}
                  >
                    {isApplied ? 'Detayı İncele' : 'İncele ve Başvur'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Job Detail & Apply Modal (with Optional AI Interview Simulation) */}
      <Modal
        isOpen={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        title={selectedJob?.title || ''}
        subtitle={
          selectedJob
            ? `${selectedJob.companyName} • ${selectedJob.department}`
            : ''
        }
        maxWidth="xl"
        footer={
          selectedJob && (
            <>
              <Button variant="outline" onClick={() => setSelectedJob(null)}>
                Kapat
              </Button>
              {appliedJobIds.has(selectedJob.id) ? (
                <Badge variant="success" dot>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Bu İlana Başvurdunuz
                </Badge>
              ) : (
                <>
                  {includeSimulation && (
                    <Button
                      variant="secondary"
                      onClick={() => handleApply(true)}
                      leftIcon={<Clock className="w-4 h-4" />}
                    >
                      Başvur ve Mülakata Şimdi Başla
                    </Button>
                  )}
                  <Button
                    variant="primary"
                    onClick={() => handleApply(false)}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    İlana Başvur
                  </Button>
                </>
              )}
            </>
          )
        }
      >
        {selectedJob && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge variant="violet">{selectedJob.workModel}</Badge>
              <Badge variant="neutral">{selectedJob.city}</Badge>
              <Badge variant="neutral">{selectedJob.sector}</Badge>
              <Badge variant="neutral">
                Deneyim: {selectedJob.experienceLevel}
              </Badge>
              <Badge variant="neutral">
                Eğitim: {selectedJob.educationLevel}
              </Badge>
              {selectedJob.salaryRange && (
                <Badge variant="pink">{selectedJob.salaryRange}</Badge>
              )}
            </div>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#292633]">İş Tanımı</h3>
              <p className="text-sm text-[#5B5766] leading-relaxed">
                {selectedJob.description}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#292633]">
                Aranan Nitelikler
              </h3>
              <p className="text-sm text-[#5B5766] leading-relaxed">
                {selectedJob.qualifications}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#292633]">
                  Teknik Beceriler
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJob.technicalSkills.map((s) => (
                    <Badge key={s} variant="violet">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#292633]">Yetkinlikler</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJob.competencies.map((c) => (
                    <Badge key={c} variant="neutral">
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Optional AI Interview Simulation Selector */}
            {!appliedJobIds.has(selectedJob.id) && (
              <div className="p-4 rounded-2xl bg-[#EEE8FA] border border-[#DFD5F5] space-y-3.5">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSimulation}
                    onChange={(e) => setIncludeSimulation(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#6C4AB6] cursor-pointer"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#292633]">
                        İsteğe Bağlı AI Mülakat Simülasyonuna Katıl
                      </span>
                      <Badge variant="pink">Prototip Arayüz</Badge>
                    </div>
                    <p className="text-xs text-[#5B5766] mt-0.5">
                      Başvurunuzla birlikte örnek mülakat simülasyonu oluşturun.
                      Dilerseniz hemen başlayabilir veya Bekleyen Mülakatlar
                      ekranından daha sonra katılabilirsiniz.
                    </p>
                  </div>
                </label>

                {includeSimulation && (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setChosenInterviewType('Canlı konuşma simülasyonu')
                        }
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          chosenInterviewType === 'Canlı konuşma simülasyonu'
                            ? 'bg-white border-[#6C4AB6] ring-2 ring-[#6C4AB6]/20'
                            : 'bg-white/75 border-[#E7E2F0] hover:border-[#6C4AB6]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-sm text-[#292633]">
                          <Mic className="w-4 h-4 text-[#6C4AB6]" />
                          Canlı konuşma simülasyonu
                        </div>
                        <p className="text-xs text-[#85818D] mt-1">
                          Soru-cevap akışını sesli konuşma arayüzü önizlemesiyle
                          deneyimleyin (~15 dk).
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setChosenInterviewType('Süreli yazılı mülakat')
                        }
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          chosenInterviewType === 'Süreli yazılı mülakat'
                            ? 'bg-white border-[#6C4AB6] ring-2 ring-[#6C4AB6]/20'
                            : 'bg-white/75 border-[#E7E2F0] hover:border-[#6C4AB6]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-sm text-[#292633]">
                          <FilePenLine className="w-4 h-4 text-[#6C4AB6]" />
                          Süreli yazılı mülakat
                        </div>
                        <p className="text-xs text-[#85818D] mt-1">
                          Geri sayım sayacı eşliğinde pozisyon sorularını yazılı
                          olarak yanıtlayın (~20 dk).
                        </p>
                      </button>
                    </div>

                    <DemoNotice
                      compact
                      title="Gerçek Sesli AI Henüz Aktif Değildir"
                      message="Mülakat simülasyonu bu aşamada yalnızca kullanıcı deneyimini göstermek için etkileşimli bir prototip olarak çalışır."
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
