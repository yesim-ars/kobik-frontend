import { SeekerProfile } from '../types';

export interface ProfileCompletionResult {
  percentage: number;
  completedCount: number;
  totalCount: number;
  missingFields: { key: string; label: string; sectionId: string }[];
}

export function calculateSeekerProfileCompletion(
  profile: SeekerProfile
): ProfileCompletionResult {
  const checks = [
    {
      key: 'fullName',
      label: 'Ad Soyad',
      sectionId: 'section-personal',
      done: profile.fullName.trim().length > 1,
    },
    {
      key: 'photo',
      label: 'Profil Fotoğrafı',
      sectionId: 'section-personal',
      done: Boolean(profile.photoDataUrl),
    },
    {
      key: 'contact',
      label: 'E-posta, Telefon ve Şehir',
      sectionId: 'section-personal',
      done:
        profile.email.trim().length > 3 &&
        profile.phone.trim().length > 5 &&
        profile.city.trim().length > 1,
    },
    {
      key: 'educations',
      label: 'Eğitim Bilgileri',
      sectionId: 'section-education',
      done: profile.educations.length > 0,
    },
    {
      key: 'experiences',
      label: 'İş Deneyimleri',
      sectionId: 'section-experience',
      done: profile.experiences.length > 0,
    },
    {
      key: 'internships',
      label: 'Staj Deneyimleri',
      sectionId: 'section-internship',
      done: profile.internships.length > 0,
    },
    {
      key: 'projects',
      label: 'Projeler',
      sectionId: 'section-projects',
      done: profile.projects.length > 0,
    },
    {
      key: 'technicalSkills',
      label: 'Teknik Beceriler',
      sectionId: 'section-skills',
      done: profile.technicalSkills.length > 0,
    },
    {
      key: 'competencies',
      label: 'Yetkinlikler',
      sectionId: 'section-skills',
      done: profile.competencies.length > 0,
    },
    {
      key: 'languages',
      label: 'Yabancı Dil Bilgileri',
      sectionId: 'section-languages',
      done: profile.languages.length > 0,
    },
    {
      key: 'certificates',
      label: 'Sertifikalar',
      sectionId: 'section-certificates',
      done: profile.certificates.length > 0,
    },
    {
      key: 'cvFile',
      label: 'CV Dosyası (PDF / DOCX)',
      sectionId: 'section-cv',
      done: Boolean(profile.cvFile),
    },
  ];

  const completedCount = checks.filter((c) => c.done).length;
  const totalCount = checks.length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  const missingFields = checks
    .filter((c) => !c.done)
    .map(({ key, label, sectionId }) => ({ key, label, sectionId }));

  return {
    percentage,
    completedCount,
    totalCount,
    missingFields,
  };
}
