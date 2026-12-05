import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Calendar,
  Edit3,
  EyeOff,
  MapPin,
  Plus,
  Power,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  EducationLevel,
  ExperienceLevel,
  InterviewType,
  JobPosting,
  WorkModel,
} from '../../types';
import {
  CITIES,
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  WORK_MODELS,
} from '../../data/demoData';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { TagInput } from '../../components/ui/TagInput';
import {
  FormField,
  inputBaseClass,
  inputErrorClass,
} from '../../components/ui/FormField';

interface JobFormState {
  title: string;
  department: string;
  description: string;
  qualifications: string;
  educationLevel: EducationLevel;
  experienceLevel: ExperienceLevel;
  technicalSkills: string[];
  competencies: string[];
  workModel: WorkModel;
  city: string;
  deadline: string;
  salaryRange: string;
  hasInterviewSimulation: boolean;
  defaultInterviewType: InterviewType;
}

const DEFAULT_FORM: JobFormState = {
  title: '',
  department: '',
  description: '',
  qualifications: '',
  educationLevel: 'Lisans',
  experienceLevel: '1-3 Yıl',
  technicalSkills: [],
  competencies: [],
  workModel: 'Hibrit',
  city: 'İstanbul',
  deadline: '',
  salaryRange: '',
  hasInterviewSimulation: true,
  defaultInterviewType: 'Canlı konuşma simülasyonu',
};

export const EmployerJobsPage: React.FC = () => {
  const { state, createJob, updateJob, deleteJob, toggleJobStatus } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'Tümü' | 'Yayında' | 'Yayından Kaldırıldı'
  >('Tümü');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [form, setForm] = useState<JobFormState>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDeleteJob, setConfirmDeleteJob] = useState<JobPosting | null>(
    null
  );

  const employerJobs = useMemo(
    () => state.jobs.filter((j) => j.isOwnedByCurrentEmployer),
    [state.jobs]
  );

  const filteredJobs = useMemo(() => {
    return employerJobs.filter((job) => {
      const matchesStatus =
        statusFilter === 'Tümü' || job.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.city.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [employerJobs, searchQuery, statusFilter]);

  const openCreateModal = () => {
    setEditingJobId(null);
    setForm({
      ...DEFAULT_FORM,
      city: state.companyProfile.city || 'İstanbul',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (job: JobPosting) => {
    setEditingJobId(job.id);
    setForm({
      title: job.title,
      department: job.department,
      description: job.description,
      qualifications: job.qualifications,
      educationLevel: job.educationLevel,
      experienceLevel: job.experienceLevel,
      technicalSkills: job.technicalSkills,
      competencies: job.competencies,
      workModel: job.workModel,
      city: job.city,
      deadline: job.deadline,
      salaryRange: job.salaryRange || '',
      hasInterviewSimulation: Boolean(job.hasInterviewSimulation),
      defaultInterviewType:
        job.defaultInterviewType || 'Canlı konuşma simülasyonu',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = (): boolean => {
    const next: Record<string, string> = {};
    if (form.title.trim().length < 3) {
      next.title = 'Pozisyon adı en az 3 karakter olmalıdır.';
    }
    if (form.department.trim().length < 2) {
      next.department = 'Departman alanı zorunludur.';
    }
    if (form.description.trim().length < 20) {
      next.description = 'İş tanımı en az 20 karakter olmalıdır.';
    }
    if (form.qualifications.trim().length < 15) {
      next.qualifications = 'Aranan nitelikler en az 15 karakter olmalıdır.';
    }
    if (form.technicalSkills.length === 0) {
      next.technicalSkills = 'En az bir teknik beceri eklemelisiniz.';
    }
    if (form.competencies.length === 0) {
      next.competencies = 'En az bir yetkinlik eklemelisiniz.';
    }
    if (!form.city) {
      next.city = 'Lütfen şehir seçin.';
    }
    if (!form.deadline) {
      next.deadline = 'Son başvuru tarihi zorunludur.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      title: form.title.trim(),
      department: form.department.trim(),
      description: form.description.trim(),
      qualifications: form.qualifications.trim(),
      educationLevel: form.educationLevel,
      experienceLevel: form.experienceLevel,
      technicalSkills: form.technicalSkills,
      competencies: form.competencies,
      workModel: form.workModel,
      city: form.city,
      deadline: form.deadline,
      salaryRange: form.salaryRange.trim() || undefined,
      hasInterviewSimulation: form.hasInterviewSimulation,
      defaultInterviewType: form.defaultInterviewType,
    };

    if (editingJobId) {
      updateJob(editingJobId, payload);
    } else {
      createJob(payload);
    }
    setIsModalOpen(false);
  };

  const activeCount = employerJobs.filter((j) => j.status === 'Yayında').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#292633]">İş İlanlarım</h1>
          <p className="text-sm text-[#85818D] mt-1">
            Yayınladığınız ilanları yönetin, düzenleyin veya yeni açık pozisyon
            oluşturun.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={openCreateModal}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Yeni İlan Oluştur
        </Button>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <Card padding="sm">
          <p className="text-xs font-medium text-[#85818D]">Toplam İlan</p>
          <p className="text-2xl font-bold text-[#292633] mt-1">
            {employerJobs.length}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs font-medium text-[#85818D]">Yayındaki İlanlar</p>
          <p className="text-2xl font-bold text-[#6C4AB6] mt-1">{activeCount}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs font-medium text-[#85818D]">Toplam Başvuru</p>
          <p className="text-2xl font-bold text-[#292633] mt-1">
            {employerJobs.reduce((acc, j) => acc + j.applicantCount, 0)}
          </p>
        </Card>
      </div>

      {/* Filter bar */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pozisyon, departman veya şehir ara..."
              className={`${inputBaseClass} pl-10`}
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['Tümü', 'Yayında', 'Yayından Kaldırıldı'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#6C4AB6] text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6] hover:bg-[#E2D8F6]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Job List */}
      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="w-6 h-6" />}
          title="Gösterilecek ilan bulunamadı"
          description="Arama filtrenizi temizleyebilir veya şirketiniz için yeni bir iş ilanı oluşturabilirsiniz."
          action={
            <Button
              variant="primary"
              onClick={openCreateModal}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Yeni İlan Oluştur
            </Button>
          }
        />
      ) : (
        <div className="space-y-3.5">
          {filteredJobs.map((job) => (
            <Card key={job.id} padding="md" hoverable>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-[#292633]">
                      {job.title}
                    </h2>
                    <Badge
                      variant={job.status === 'Yayında' ? 'success' : 'neutral'}
                      dot
                    >
                      {job.status}
                    </Badge>
                    <Badge variant="violet">{job.workModel}</Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#85818D]">
                    <span className="font-semibold text-[#292633]">
                      Departman: {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#6C4AB6]" />
                      {job.city}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Yayın: {job.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#9E3D63]" />
                      Son Başvuru: {job.deadline}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#6C4AB6]">
                      <Users className="w-3.5 h-3.5" />
                      {job.applicantCount} Başvuru
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.technicalSkills.slice(0, 5).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#E7E2F0] text-[11px] font-medium text-[#5B5766]"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.salaryRange && (
                      <span className="px-2 py-0.5 rounded-md bg-[#FDF0F5] border border-[#F4A6C1] text-[11px] font-semibold text-[#9E3D63]">
                        {job.salaryRange}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openEditModal(job)}
                    leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                  >
                    Düzenle
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleJobStatus(job.id)}
                    leftIcon={
                      job.status === 'Yayında' ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Power className="w-3.5 h-3.5 text-[#1F6E43]" />
                      )
                    }
                  >
                    {job.status === 'Yayında'
                      ? 'Yayından Kaldır'
                      : 'Yayına Al'}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setConfirmDeleteJob(job)}
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    Sil
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create / Edit Job Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingJobId ? 'İş İlanını Düzenle' : 'Yeni İş İlanı Oluştur'}
        subtitle="İlan yayınlandığında iş arayan kullanıcıların ilan ekranında da görünür."
        maxWidth="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Vazgeç
            </Button>
            <Button variant="primary" onClick={handleSaveJob}>
              {editingJobId ? 'Değişiklikleri Kaydet' : 'İlanı Yayınla'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveJob} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Pozisyon Adı"
              htmlFor="job-title"
              required
              error={errors.title}
            >
              <input
                id="job-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Örn. Kıdemli Frontend Geliştirici"
                className={errors.title ? inputErrorClass : inputBaseClass}
              />
            </FormField>

            <FormField
              label="Departman"
              htmlFor="job-dept"
              required
              error={errors.department}
            >
              <input
                id="job-dept"
                type="text"
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                placeholder="Örn. Yazılım Geliştirme"
                className={errors.department ? inputErrorClass : inputBaseClass}
              />
            </FormField>
          </div>

          <FormField
            label="İş Tanımı"
            htmlFor="job-desc"
            required
            error={errors.description}
          >
            <textarea
              id="job-desc"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Pozisyonun temel sorumluluklarını ve günlük iş kapsamını açıklayın..."
              className={errors.description ? inputErrorClass : inputBaseClass}
            />
          </FormField>

          <FormField
            label="Aranan Nitelikler"
            htmlFor="job-qual"
            required
            error={errors.qualifications}
          >
            <textarea
              id="job-qual"
              rows={3}
              value={form.qualifications}
              onChange={(e) =>
                setForm({ ...form, qualifications: e.target.value })
              }
              placeholder="Adayda beklediğiniz deneyim, bilgi birikimi ve nitelikleri yazın..."
              className={
                errors.qualifications ? inputErrorClass : inputBaseClass
              }
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <FormField label="Eğitim Seviyesi" htmlFor="job-edu" required>
              <select
                id="job-edu"
                value={form.educationLevel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    educationLevel: e.target.value as EducationLevel,
                  })
                }
                className={inputBaseClass}
              >
                {EDUCATION_LEVELS.map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Deneyim Süresi" htmlFor="job-exp" required>
              <select
                id="job-exp"
                value={form.experienceLevel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    experienceLevel: e.target.value as ExperienceLevel,
                  })
                }
                className={inputBaseClass}
              >
                {EXPERIENCE_LEVELS.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Çalışma Şekli" htmlFor="job-work" required>
              <select
                id="job-work"
                value={form.workModel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    workModel: e.target.value as WorkModel,
                  })
                }
                className={inputBaseClass}
              >
                {WORK_MODELS.map((wm) => (
                  <option key={wm} value={wm}>
                    {wm}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField
              label="Şehir"
              htmlFor="job-city"
              required
              error={errors.city}
            >
              <select
                id="job-city"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={errors.city ? inputErrorClass : inputBaseClass}
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="Son Başvuru Tarihi"
              htmlFor="job-deadline"
              required
              error={errors.deadline}
            >
              <input
                id="job-deadline"
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className={errors.deadline ? inputErrorClass : inputBaseClass}
              />
            </FormField>

            <FormField
              label="Maaş Aralığı (İsteğe bağlı)"
              htmlFor="job-salary"
            >
              <input
                id="job-salary"
                type="text"
                value={form.salaryRange}
                onChange={(e) =>
                  setForm({ ...form, salaryRange: e.target.value })
                }
                placeholder="Örn. 45.000 TL – 60.000 TL"
                className={inputBaseClass}
              />
            </FormField>
          </div>

          <TagInput
            label="Teknik Beceriler"
            required
            tags={form.technicalSkills}
            onChange={(tags) => setForm({ ...form, technicalSkills: tags })}
            suggestions={[
              'React',
              'TypeScript',
              'SQL',
              'Python',
              'Excel',
              'Figma',
              'Power BI',
              'Git',
            ]}
            error={errors.technicalSkills}
          />

          <TagInput
            label="Yetkinlikler"
            required
            tags={form.competencies}
            onChange={(tags) => setForm({ ...form, competencies: tags })}
            suggestions={[
              'Problem Çözme',
              'Analitik Düşünme',
              'Ekip İletişimi',
              'Sorumluluk Alma',
              'Zaman Yönetimi',
              'Sunum Becerisi',
            ]}
            error={errors.competencies}
          />
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmDeleteJob)}
        onClose={() => setConfirmDeleteJob(null)}
        title="İlanı Silmek İstediğinize Emin Misiniz?"
        maxWidth="md"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setConfirmDeleteJob(null)}
            >
              İptal
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirmDeleteJob) {
                  deleteJob(confirmDeleteJob.id);
                  setConfirmDeleteJob(null);
                }
              }}
            >
              Evet, İlanı Sil
            </Button>
          </>
        }
      >
        <p className="text-sm text-[#292633]">
          <strong>{confirmDeleteJob?.title}</strong> ilanını sildiğinizde bu
          ilan listeden kalıcı olarak kaldırılır.
        </p>
      </Modal>
    </div>
  );
};
