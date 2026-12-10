import React, { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  Eye,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Plus,
  Save,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  EducationLevel,
  LanguageItem,
  SeekerProfile,
  UploadedFile,
} from '../../types';
import { CITIES, EDUCATION_LEVELS } from '../../data/demoData';
import { calculateSeekerProfileCompletion } from '../../utils/profileCompletion';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ScoreBar } from '../../components/ui/ScoreBar';
import { TagInput } from '../../components/ui/TagInput';
import { CvPreviewModal } from '../../components/ui/CvPreviewModal';
import { FormField, inputBaseClass } from '../../components/ui/FormField';

const LANGUAGE_LEVELS: LanguageItem['level'][] = [
  'Başlangıç (A1-A2)',
  'Orta (B1-B2)',
  'İleri (C1-C2)',
  'Anadil',
];

export const SeekerProfilePage: React.FC = () => {
  const { state, updateSeekerProfile, addToast } = useApp();
  const [profile, setProfile] = useState<SeekerProfile>(state.seekerProfile);
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  // Sub-item draft inputs
  const [eduDraft, setEduDraft] = useState({
    school: '',
    department: '',
    degree: 'Lisans' as EducationLevel,
    startYear: '',
    endYear: '',
  });
  const [expDraft, setExpDraft] = useState({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    description: '',
  });
  const [internDraft, setInternDraft] = useState({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    description: '',
  });
  const [projDraft, setProjDraft] = useState({
    title: '',
    role: '',
    description: '',
    technologies: '',
  });
  const [langDraft, setLangDraft] = useState<{
    language: string;
    level: LanguageItem['level'];
  }>({ language: '', level: 'Orta (B1-B2)' });
  const [certDraft, setCertDraft] = useState({
    name: '',
    issuer: '',
    year: '',
  });

  const completion = useMemo(
    () => calculateSeekerProfileCompletion(profile),
    [profile]
  );

  const persistProfile = (next: SeekerProfile) => {
    setProfile(next);
    updateSeekerProfile(next);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast({
        type: 'error',
        title: 'Geçersiz dosya formatı',
        description: 'Lütfen PNG veya JPG formatında profil fotoğrafı seçin.',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const next = { ...profile, photoDataUrl: String(reader.result) };
      persistProfile(next);
    };
    reader.readAsDataURL(file);
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx') {
      addToast({
        type: 'error',
        title: 'Desteklenmeyen CV formatı',
        description: 'CV yalnızca PDF veya DOCX formatında yüklenebilir.',
      });
      return;
    }
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const uploaded: UploadedFile = {
      name: file.name,
      sizeLabel:
        sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
      type: ext,
      uploadedAt: new Date().toISOString().slice(0, 10),
      previewText: `${profile.fullName || 'Aday'} — Yüklenen CV Belgesi (${file.name})\n\nŞehir: ${profile.city}\nTeknik Beceriler: ${profile.technicalSkills.join(', ') || 'Belirtilmedi'}\n\nNot: Gerçek PDF/DOCX içerik çözümleyici backend entegrasyonu ile devreye alınacaktır.`,
    };
    persistProfile({ ...profile, cvFile: uploaded });
  };

  const handleSaveBasic = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.fullName.trim().length < 2) {
      addToast({
        type: 'error',
        title: 'Ad Soyad zorunludur',
        description: 'Lütfen geçerli bir ad soyad girin.',
      });
      return;
    }
    updateSeekerProfile(profile);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#292633]">Profilim</h1>
          <p className="text-sm text-[#85818D] mt-1">
            Kariyer bilgilerinizi ve CV’nizi tamamlayarak size uygun KOBİ
            ilanlarıyla daha doğru eşleşin.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => updateSeekerProfile(profile)}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Profili Kaydet
        </Button>
      </div>

      {/* Profile Completion Progress Card */}
      <Card variant="lavender" padding="md" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#292633]">
              Profil Tamamlanma Durumu ({completion.completedCount}/
              {completion.totalCount} Bölüm)
            </h2>
            <p className="text-xs text-[#5B5766] mt-0.5">
              {completion.percentage === 100
                ? 'Tebrikler! Profilinizdeki tüm alanlar eksiksiz dolduruldu.'
                : 'Eksik alanları tamamlayarak eşleşme kalitenizi artırabilirsiniz.'}
            </p>
          </div>
          <Badge variant={completion.percentage === 100 ? 'success' : 'violet'}>
            %{completion.percentage} Tamamlandı
          </Badge>
        </div>

        <ScoreBar
          label="Genel Profil Doluluk Oranı"
          value={completion.percentage}
          accent={completion.percentage === 100 ? 'success' : 'pink'}
        />

        {completion.missingFields.length > 0 && (
          <div className="pt-1">
            <p className="text-xs font-semibold text-[#292633] mb-1.5">
              Eksik Alanlar (tıklayarak ilgili bölüme gidebilirsiniz):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {completion.missingFields.map((field) => (
                <button
                  key={field.key}
                  type="button"
                  onClick={() => scrollToSection(field.sectionId)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#B6E5DF] text-xs font-semibold text-[#0F766E] hover:bg-[#EBF9F7] transition-colors cursor-pointer"
                >
                  + {field.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* 1. Personal Info + Photo */}
      <Card id="section-personal" padding="lg" className="space-y-5">
        <div className="flex items-center gap-2 border-b border-[#DCECE2] pb-3">
          <User className="w-5 h-5 text-[#15803D]" />
          <h2 className="text-base font-bold text-[#292633]">
            Kişisel Bilgiler ve Profil Fotoğrafı
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
          <div className="w-16 h-16 rounded-2xl bg-[#ECFDF3] border border-[#BBE9CE] flex items-center justify-center overflow-hidden shrink-0">
            {profile.photoDataUrl ? (
              <img
                src={profile.photoDataUrl}
                alt={profile.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-7 h-7 text-[#15803D]" />
            )}
          </div>
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#292633]">
              Profil Fotoğrafı
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECFDF3] text-[#15803D] hover:bg-[#DDF7E8] text-xs font-semibold cursor-pointer">
                <Camera className="w-3.5 h-3.5" />
                {profile.photoDataUrl ? 'Fotoğrafı Değiştir' : 'Fotoğraf Yükle'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {profile.photoDataUrl && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    persistProfile({ ...profile, photoDataUrl: undefined })
                  }
                >
                  Kaldır
                </Button>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSaveBasic} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Ad Soyad" htmlFor="seeker-name" required>
            <input
              id="seeker-name"
              type="text"
              value={profile.fullName}
              onChange={(e) =>
                setProfile({ ...profile, fullName: e.target.value })
              }
              className={inputBaseClass}
            />
          </FormField>

          <FormField label="E-posta" htmlFor="seeker-email" required>
            <input
              id="seeker-email"
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              className={inputBaseClass}
            />
          </FormField>

          <FormField label="Telefon" htmlFor="seeker-phone" required>
            <input
              id="seeker-phone"
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              placeholder="05XX XXX XX XX"
              className={inputBaseClass}
            />
          </FormField>

          <FormField label="Şehir" htmlFor="seeker-city" required>
            <select
              id="seeker-city"
              value={profile.city}
              onChange={(e) =>
                setProfile({ ...profile, city: e.target.value })
              }
              className={inputBaseClass}
            >
              <option value="">Şehir seçin...</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>
        </form>
      </Card>

      {/* 2. CV Upload */}
      <Card id="section-cv" padding="lg" className="space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#DCECE2] pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#15803D]" />
            <h2 className="text-base font-bold text-[#292633]">
              CV Yükleme Alanı (PDF / DOCX)
            </h2>
          </div>
          {profile.cvFile ? (
            <Badge variant="success" dot>
              CV Yüklü
            </Badge>
          ) : (
            <Badge variant="violet">Eksik</Badge>
          )}
        </div>

        {profile.cvFile ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#292633] truncate">
                  {profile.cvFile.name}
                </p>
                <p className="text-xs text-[#85818D]">
                  {profile.cvFile.type.toUpperCase()} • {profile.cvFile.sizeLabel}{' '}
                  • Yüklendi: {profile.cvFile.uploadedAt}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCvPreviewOpen(true)}
                leftIcon={<Eye className="w-3.5 h-3.5" />}
              >
                Önizle
              </Button>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCECE2] bg-white hover:border-[#15803D] text-xs font-semibold text-[#292633] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#15803D]" />
                Değiştir
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleCvUpload}
                  className="hidden"
                />
              </label>
              <Button
                variant="danger"
                size="sm"
                onClick={() => persistProfile({ ...profile, cvFile: undefined })}
                leftIcon={<Trash2 className="w-3.5 h-3.5" />}
              >
                Kaldır
              </Button>
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center gap-2 p-7 rounded-2xl border-2 border-dashed border-[#A7DEC0] bg-[#FFFDF8] hover:border-[#15803D] cursor-pointer transition-colors text-center">
            <div className="w-11 h-11 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-[#292633]">
              CV Dosyanızı Yükleyin
            </p>
            <p className="text-xs text-[#85818D]">
              Yalnızca <strong>PDF</strong> veya <strong>DOCX</strong> formatı
              desteklenir
            </p>
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={handleCvUpload}
              className="hidden"
            />
          </label>
        )}
      </Card>

      {/* 3. Skills & Competencies */}
      <Card id="section-skills" padding="lg" className="space-y-5">
        <div className="border-b border-[#DCECE2] pb-3">
          <h2 className="text-base font-bold text-[#292633]">
            Teknik Beceriler ve Yetkinlikler
          </h2>
        </div>
        <TagInput
          label="Teknik Beceriler"
          tags={profile.technicalSkills}
          onChange={(tags) =>
            setProfile({ ...profile, technicalSkills: tags })
          }
          suggestions={[
            'React',
            'TypeScript',
            'Python',
            'SQL',
            'Power BI',
            'Excel',
            'Figma',
            'Node.js',
          ]}
        />
        <TagInput
          label="Yetkinlikler"
          tags={profile.competencies}
          onChange={(tags) => setProfile({ ...profile, competencies: tags })}
          suggestions={[
            'Analitik Düşünme',
            'Problem Çözme',
            'Ekip İletişimi',
            'Zaman Yönetimi',
            'Sunum Becerisi',
            'Liderlik',
          ]}
        />
      </Card>

      {/* 4. Education */}
      <Card id="section-education" padding="lg" className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#DCECE2] pb-3">
          <GraduationCap className="w-5 h-5 text-[#15803D]" />
          <h2 className="text-base font-bold text-[#292633]">
            Eğitim Bilgileri
          </h2>
        </div>

        <div className="space-y-2.5">
          {profile.educations.map((edu) => (
            <div
              key={edu.id}
              className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
            >
              <div>
                <p className="text-sm font-bold text-[#292633]">{edu.school}</p>
                <p className="text-xs text-[#5B5766]">
                  {edu.department} • {edu.degree}
                </p>
                <p className="text-xs text-[#85818D] mt-0.5">
                  {edu.startYear} – {edu.endYear}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  persistProfile({
                    ...profile,
                    educations: profile.educations.filter(
                      (i) => i.id !== edu.id
                    ),
                  })
                }
              >
                <Trash2 className="w-4 h-4 text-[#B5384B]" />
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5 pt-2">
          <input
            type="text"
            placeholder="Okul / Üniversite"
            value={eduDraft.school}
            onChange={(e) =>
              setEduDraft({ ...eduDraft, school: e.target.value })
            }
            className={`${inputBaseClass} md:col-span-2`}
          />
          <input
            type="text"
            placeholder="Bölüm"
            value={eduDraft.department}
            onChange={(e) =>
              setEduDraft({ ...eduDraft, department: e.target.value })
            }
            className={inputBaseClass}
          />
          <select
            value={eduDraft.degree}
            onChange={(e) =>
              setEduDraft({
                ...eduDraft,
                degree: e.target.value as EducationLevel,
              })
            }
            className={inputBaseClass}
          >
            {EDUCATION_LEVELS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <div className="flex gap-1.5">
            <input
              type="text"
              placeholder="2020-2024"
              value={eduDraft.endYear}
              onChange={(e) =>
                setEduDraft({
                  ...eduDraft,
                  startYear: 'Başlangıç',
                  endYear: e.target.value,
                })
              }
              className={inputBaseClass}
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (!eduDraft.school.trim() || !eduDraft.department.trim()) {
                  addToast({
                    type: 'error',
                    title: 'Eksik eğitim bilgisi',
                    description: 'Okul ve bölüm alanlarını doldurun.',
                  });
                  return;
                }
                const next = {
                  ...profile,
                  educations: [
                    ...profile.educations,
                    {
                      id: `edu-${Date.now()}`,
                      school: eduDraft.school.trim(),
                      department: eduDraft.department.trim(),
                      degree: eduDraft.degree,
                      startYear: eduDraft.endYear.includes('-')
                        ? eduDraft.endYear.split('-')[0].trim()
                        : '2020',
                      endYear: eduDraft.endYear.includes('-')
                        ? eduDraft.endYear.split('-')[1].trim()
                        : eduDraft.endYear.trim() || '2024',
                    },
                  ],
                };
                persistProfile(next);
                setEduDraft({
                  school: '',
                  department: '',
                  degree: 'Lisans',
                  startYear: '',
                  endYear: '',
                });
              }}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* 5. Work Experience */}
      <Card id="section-experience" padding="lg" className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#DCECE2] pb-3">
          <Briefcase className="w-5 h-5 text-[#15803D]" />
          <h2 className="text-base font-bold text-[#292633]">İş Deneyimleri</h2>
        </div>

        <div className="space-y-2.5">
          {profile.experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
            >
              <div>
                <p className="text-sm font-bold text-[#292633]">
                  {exp.role} — {exp.company}
                </p>
                <p className="text-xs text-[#85818D]">
                  {exp.startDate} – {exp.endDate}
                </p>
                {exp.description && (
                  <p className="text-xs text-[#5B5766] mt-1">
                    {exp.description}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  persistProfile({
                    ...profile,
                    experiences: profile.experiences.filter(
                      (i) => i.id !== exp.id
                    ),
                  })
                }
              >
                <Trash2 className="w-4 h-4 text-[#B5384B]" />
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <input
            type="text"
            placeholder="Şirket Adı"
            value={expDraft.company}
            onChange={(e) =>
              setExpDraft({ ...expDraft, company: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Pozisyon"
            value={expDraft.role}
            onChange={(e) => setExpDraft({ ...expDraft, role: e.target.value })}
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Tarih (örn. 2024 - Devam)"
            value={expDraft.startDate}
            onChange={(e) =>
              setExpDraft({ ...expDraft, startDate: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Kısa görev açıklaması"
            value={expDraft.description}
            onChange={(e) =>
              setExpDraft({ ...expDraft, description: e.target.value })
            }
            className={`${inputBaseClass} md:col-span-2`}
          />
          <Button
            variant="secondary"
            onClick={() => {
              if (!expDraft.company.trim() || !expDraft.role.trim()) {
                addToast({
                  type: 'error',
                  title: 'Eksik deneyim bilgisi',
                  description: 'Şirket adı ve pozisyon alanlarını doldurun.',
                });
                return;
              }
              persistProfile({
                ...profile,
                experiences: [
                  ...profile.experiences,
                  {
                    id: `exp-${Date.now()}`,
                    company: expDraft.company.trim(),
                    role: expDraft.role.trim(),
                    startDate: expDraft.startDate.trim() || '2024',
                    endDate: 'Devam',
                    description: expDraft.description.trim(),
                  },
                ],
              });
              setExpDraft({
                company: '',
                role: '',
                startDate: '',
                endDate: '',
                description: '',
              });
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Deneyim Ekle
          </Button>
        </div>
      </Card>

      {/* 6. Internships */}
      <Card id="section-internship" padding="lg" className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#DCECE2] pb-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#15803D]" />
            <h2 className="text-base font-bold text-[#292633]">
              Staj Deneyimleri
            </h2>
          </div>
          {profile.internships.length === 0 && (
            <Badge variant="violet">Eksik</Badge>
          )}
        </div>

        {profile.internships.length > 0 && (
          <div className="space-y-2.5">
            {profile.internships.map((intern) => (
              <div
                key={intern.id}
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
              >
                <div>
                  <p className="text-sm font-bold text-[#292633]">
                    {intern.role} — {intern.company}
                  </p>
                  <p className="text-xs text-[#85818D]">{intern.startDate}</p>
                  {intern.description && (
                    <p className="text-xs text-[#5B5766] mt-1">
                      {intern.description}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    persistProfile({
                      ...profile,
                      internships: profile.internships.filter(
                        (i) => i.id !== intern.id
                      ),
                    })
                  }
                >
                  <Trash2 className="w-4 h-4 text-[#B5384B]" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <input
            type="text"
            placeholder="Kurum / Şirket"
            value={internDraft.company}
            onChange={(e) =>
              setInternDraft({ ...internDraft, company: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Staj Departmanı / Rol"
            value={internDraft.role}
            onChange={(e) =>
              setInternDraft({ ...internDraft, role: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Dönem (örn. Yaz 2023)"
            value={internDraft.startDate}
            onChange={(e) =>
              setInternDraft({ ...internDraft, startDate: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Staj süresince yaptığınız çalışmalar"
            value={internDraft.description}
            onChange={(e) =>
              setInternDraft({ ...internDraft, description: e.target.value })
            }
            className={`${inputBaseClass} md:col-span-2`}
          />
          <Button
            variant="secondary"
            onClick={() => {
              if (!internDraft.company.trim() || !internDraft.role.trim()) {
                addToast({
                  type: 'error',
                  title: 'Eksik staj bilgisi',
                  description: 'Kurum ve staj rolünü girin.',
                });
                return;
              }
              persistProfile({
                ...profile,
                internships: [
                  ...profile.internships,
                  {
                    id: `int-${Date.now()}`,
                    company: internDraft.company.trim(),
                    role: internDraft.role.trim(),
                    startDate: internDraft.startDate.trim() || '2023',
                    endDate: '',
                    description: internDraft.description.trim(),
                  },
                ],
              });
              setInternDraft({
                company: '',
                role: '',
                startDate: '',
                endDate: '',
                description: '',
              });
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Staj Ekle
          </Button>
        </div>
      </Card>

      {/* 7. Projects */}
      <Card id="section-projects" padding="lg" className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#DCECE2] pb-3">
          <FolderGit2 className="w-5 h-5 text-[#15803D]" />
          <h2 className="text-base font-bold text-[#292633]">Projeler</h2>
        </div>

        <div className="space-y-2.5">
          {profile.projects.map((proj) => (
            <div
              key={proj.id}
              className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
            >
              <div>
                <p className="text-sm font-bold text-[#292633]">
                  {proj.title}{' '}
                  <span className="font-normal text-[#85818D]">
                    • {proj.role}
                  </span>
                </p>
                <p className="text-xs text-[#5B5766] mt-0.5">
                  {proj.description}
                </p>
                {proj.technologies && (
                  <p className="text-[11px] font-semibold text-[#15803D] mt-1">
                    Teknolojiler: {proj.technologies}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  persistProfile({
                    ...profile,
                    projects: profile.projects.filter((p) => p.id !== proj.id),
                  })
                }
              >
                <Trash2 className="w-4 h-4 text-[#B5384B]" />
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <input
            type="text"
            placeholder="Proje Adı"
            value={projDraft.title}
            onChange={(e) =>
              setProjDraft({ ...projDraft, title: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Projedeki Rolünüz"
            value={projDraft.role}
            onChange={(e) =>
              setProjDraft({ ...projDraft, role: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Kullanılan Teknolojiler"
            value={projDraft.technologies}
            onChange={(e) =>
              setProjDraft({ ...projDraft, technologies: e.target.value })
            }
            className={inputBaseClass}
          />
          <input
            type="text"
            placeholder="Kısa proje özeti"
            value={projDraft.description}
            onChange={(e) =>
              setProjDraft({ ...projDraft, description: e.target.value })
            }
            className={`${inputBaseClass} md:col-span-2`}
          />
          <Button
            variant="secondary"
            onClick={() => {
              if (!projDraft.title.trim()) {
                addToast({
                  type: 'error',
                  title: 'Proje adı gerekli',
                  description: 'Lütfen proje adını girin.',
                });
                return;
              }
              persistProfile({
                ...profile,
                projects: [
                  ...profile.projects,
                  {
                    id: `proj-${Date.now()}`,
                    title: projDraft.title.trim(),
                    role: projDraft.role.trim() || 'Katılımcı',
                    description: projDraft.description.trim(),
                    technologies: projDraft.technologies.trim(),
                  },
                ],
              });
              setProjDraft({
                title: '',
                role: '',
                description: '',
                technologies: '',
              });
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Proje Ekle
          </Button>
        </div>
      </Card>

      {/* 8. Languages & 9. Certificates side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card id="section-languages" padding="lg" className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[#DCECE2] pb-3">
            <Globe className="w-5 h-5 text-[#15803D]" />
            <h2 className="text-base font-bold text-[#292633]">
              Yabancı Dil Bilgileri
            </h2>
          </div>

          <div className="space-y-2">
            {profile.languages.map((lang) => (
              <div
                key={lang.id}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
              >
                <div className="text-sm">
                  <span className="font-bold text-[#292633]">
                    {lang.language}
                  </span>{' '}
                  <span className="text-xs text-[#85818D]">• {lang.level}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    persistProfile({
                      ...profile,
                      languages: profile.languages.filter(
                        (l) => l.id !== lang.id
                      ),
                    })
                  }
                >
                  <Trash2 className="w-4 h-4 text-[#B5384B]" />
                </Button>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Dil (örn. Almanca)"
              value={langDraft.language}
              onChange={(e) =>
                setLangDraft({ ...langDraft, language: e.target.value })
              }
              className={inputBaseClass}
            />
            <select
              value={langDraft.level}
              onChange={(e) =>
                setLangDraft({
                  ...langDraft,
                  level: e.target.value as LanguageItem['level'],
                })
              }
              className={inputBaseClass}
            >
              {LANGUAGE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            <Button
              variant="secondary"
              onClick={() => {
                if (!langDraft.language.trim()) return;
                persistProfile({
                  ...profile,
                  languages: [
                    ...profile.languages,
                    {
                      id: `lang-${Date.now()}`,
                      language: langDraft.language.trim(),
                      level: langDraft.level,
                    },
                  ],
                });
                setLangDraft({ language: '', level: 'Orta (B1-B2)' });
              }}
            >
              Ekle
            </Button>
          </div>
        </Card>

        <Card id="section-certificates" padding="lg" className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#DCECE2] pb-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#15803D]" />
              <h2 className="text-base font-bold text-[#292633]">
                Sertifikalar
              </h2>
            </div>
            {profile.certificates.length === 0 && (
              <Badge variant="violet">Eksik</Badge>
            )}
          </div>

          <div className="space-y-2">
            {profile.certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]"
              >
                <div className="text-xs">
                  <p className="font-bold text-[#292633] text-sm">
                    {cert.name}
                  </p>
                  <p className="text-[#85818D]">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    persistProfile({
                      ...profile,
                      certificates: profile.certificates.filter(
                        (c) => c.id !== cert.id
                      ),
                    })
                  }
                >
                  <Trash2 className="w-4 h-4 text-[#B5384B]" />
                </Button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="Sertifika Adı"
              value={certDraft.name}
              onChange={(e) =>
                setCertDraft({ ...certDraft, name: e.target.value })
              }
              className={inputBaseClass}
            />
            <input
              type="text"
              placeholder="Kurum"
              value={certDraft.issuer}
              onChange={(e) =>
                setCertDraft({ ...certDraft, issuer: e.target.value })
              }
              className={inputBaseClass}
            />
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="Yıl"
                value={certDraft.year}
                onChange={(e) =>
                  setCertDraft({ ...certDraft, year: e.target.value })
                }
                className={inputBaseClass}
              />
              <Button
                variant="secondary"
                onClick={() => {
                  if (!certDraft.name.trim()) return;
                  persistProfile({
                    ...profile,
                    certificates: [
                      ...profile.certificates,
                      {
                        id: `cert-${Date.now()}`,
                        name: certDraft.name.trim(),
                        issuer: certDraft.issuer.trim() || 'Kurum',
                        year: certDraft.year.trim() || '2025',
                      },
                    ],
                  });
                  setCertDraft({ name: '', issuer: '', year: '' });
                }}
              >
                Ekle
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <CvPreviewModal
        isOpen={cvPreviewOpen}
        onClose={() => setCvPreviewOpen(false)}
        ownerName={profile.fullName || 'Profilim'}
        cvFile={profile.cvFile}
      />
    </div>
  );
};
