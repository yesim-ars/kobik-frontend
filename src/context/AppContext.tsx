import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  AppState,
  AuthUser,
  CandidateStatus,
  CompanyProfile,
  InterviewType,
  JobPosting,
  PendingInterview,
  SeekerApplication,
  SeekerJobMatch,
  SeekerProfile,
  ToastMessage,
  UploadedFile,
  UserRole,
} from '../types';
import { STORAGE_KEYS } from '../config/theme';
import { createInitialAppState } from '../data/demoData';
import { ToastContainer } from '../components/ui/ToastContainer';

interface AppContextValue {
  state: AppState;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  // Auth & Role
  login: (email: string, fullName?: string) => void;
  register: (fullName: string, email: string) => void;
  logout: () => void;
  selectRole: (role: Exclude<UserRole, null>) => void;
  resetPrototypeData: () => void;

  // Employer Actions
  saveCompanyProfile: (profile: Omit<CompanyProfile, 'isCompleted'>) => void;
  createJob: (
    job: Omit<
      JobPosting,
      | 'id'
      | 'companyName'
      | 'companyLogo'
      | 'sector'
      | 'isOwnedByCurrentEmployer'
      | 'publishedAt'
      | 'status'
      | 'applicantCount'
    >
  ) => void;
  updateJob: (id: string, updates: Partial<JobPosting>) => void;
  deleteJob: (id: string) => void;
  toggleJobStatus: (id: string) => void;
  updateCandidateStatus: (candidateId: string, status: CandidateStatus) => void;
  updateCandidateCv: (candidateId: string, cvFile: UploadedFile) => void;
  inviteMatchedCandidate: (candidateId: string) => void;

  // Seeker Actions
  updateSeekerProfile: (profile: SeekerProfile) => void;
  applyToJob: (
    jobId: string,
    options?: {
      withInterview?: boolean;
      interviewType?: InterviewType;
    }
  ) => { applicationId: string; interviewId?: string } | null;
  completeInterviewSimulation: (
    interviewId: string,
    answersSummary: string[]
  ) => void;
  seekerMatches: SeekerJobMatch[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadPersistedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.APP_STATE);
    if (!raw) return createInitialAppState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = createInitialAppState();
    return {
      ...defaults,
      ...parsed,
      companyProfile: {
        ...defaults.companyProfile,
        ...(parsed.companyProfile || {}),
      },
      seekerProfile: {
        ...defaults.seekerProfile,
        ...(parsed.seekerProfile || {}),
      },
    };
  } catch {
    return createInitialAppState();
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<AppState>(loadPersistedState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(state));
    } catch {
      // Storage quota fallback silently ignored in prototype mode
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const login = useCallback(
    (email: string, fullName?: string) => {
      const derivedName =
        fullName?.trim() ||
        email
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

      const user: AuthUser = {
        id: `usr-${Date.now()}`,
        fullName: derivedName,
        email: email.trim().toLowerCase(),
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        user,
        seekerProfile: {
          ...prev.seekerProfile,
          email: prev.seekerProfile.email || user.email,
        },
      }));

      addToast({
        type: 'success',
        title: 'Giriş yapıldı',
        description: `Hoş geldiniz, ${user.fullName}. Lütfen devam etmek için rolünüzü seçin.`,
      });
    },
    [addToast]
  );

  const register = useCallback(
    (fullName: string, email: string) => {
      const cleanName = fullName.trim();
      const cleanEmail = email.trim().toLowerCase();
      const user: AuthUser = {
        id: `usr-${Date.now()}`,
        fullName: cleanName,
        email: cleanEmail,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        user,
        role: null,
        seekerProfile: {
          ...prev.seekerProfile,
          fullName: cleanName,
          email: cleanEmail,
        },
      }));

      addToast({
        type: 'success',
        title: 'Hesap oluşturuldu',
        description: 'Şimdi rolünüzü seçerek KOBİK deneyiminizi başlatabilirsiniz.',
      });
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      user: null,
      role: null,
    }));
    addToast({
      type: 'info',
      title: 'Çıkış yapıldı',
      description: 'Oturumunuz güvenli şekilde sonlandırıldı.',
    });
  }, [addToast]);

  const selectRole = useCallback((role: Exclude<UserRole, null>) => {
    setState((prev) => ({
      ...prev,
      role,
    }));
  }, []);

  const resetPrototypeData = useCallback(() => {
    const fresh = createInitialAppState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEYS.APP_STATE);
    addToast({
      type: 'info',
      title: 'Örnek veriler sıfırlandı',
      description: 'Prototip başlangıç durumuna döndürüldü.',
    });
  }, [addToast]);

  const saveCompanyProfile = useCallback(
    (profile: Omit<CompanyProfile, 'isCompleted'>) => {
      setState((prev) => {
        const updatedCompany: CompanyProfile = {
          ...profile,
          isCompleted: true,
        };
        const updatedJobs = prev.jobs.map((job) =>
          job.isOwnedByCurrentEmployer
            ? {
                ...job,
                companyName: updatedCompany.name,
                companyLogo: updatedCompany.logoDataUrl,
                sector: updatedCompany.sector || job.sector,
              }
            : job
        );
        return {
          ...prev,
          companyProfile: updatedCompany,
          jobs: updatedJobs,
        };
      });

      addToast({
        type: 'success',
        title: 'Şirket bilgileri kaydedildi',
        description: 'Şirket profiliniz güncel olarak kaydedildi.',
      });
    },
    [addToast]
  );

  const createJob = useCallback(
    (
      jobInput: Omit<
        JobPosting,
        | 'id'
        | 'companyName'
        | 'companyLogo'
        | 'sector'
        | 'isOwnedByCurrentEmployer'
        | 'publishedAt'
        | 'status'
        | 'applicantCount'
      >
    ) => {
      setState((prev) => {
        const newJob: JobPosting = {
          ...jobInput,
          id: `job-emp-${Date.now()}`,
          companyName: prev.companyProfile.name || 'Şirketiniz',
          companyLogo: prev.companyProfile.logoDataUrl,
          sector: prev.companyProfile.sector || 'Bilişim ve Yazılım',
          isOwnedByCurrentEmployer: true,
          publishedAt: new Date().toISOString().slice(0, 10),
          status: 'Yayında',
          applicantCount: 0,
        };
        return {
          ...prev,
          jobs: [newJob, ...prev.jobs],
        };
      });
      addToast({
        type: 'success',
        title: 'İş ilanı yayınlandı',
        description: 'Yeni ilanınız İş İlanlarım listesinde ve aday ekranında yayına alındı.',
      });
    },
    [addToast]
  );

  const updateJob = useCallback(
    (id: string, updates: Partial<JobPosting>) => {
      setState((prev) => ({
        ...prev,
        jobs: prev.jobs.map((job) =>
          job.id === id ? { ...job, ...updates } : job
        ),
      }));
      addToast({
        type: 'success',
        title: 'İlan güncellendi',
        description: 'İlan değişiklikleri başarıyla kaydedildi.',
      });
    },
    [addToast]
  );

  const deleteJob = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        jobs: prev.jobs.filter((job) => job.id !== id),
      }));
      addToast({
        type: 'info',
        title: 'İlan silindi',
        description: 'Seçilen iş ilanı listeden kaldırıldı.',
      });
    },
    [addToast]
  );

  const toggleJobStatus = useCallback(
    (id: string) => {
      setState((prev) => {
        const target = prev.jobs.find((j) => j.id === id);
        if (!target) return prev;
        const nextStatus =
          target.status === 'Yayında' ? 'Yayından Kaldırıldı' : 'Yayında';
        addToast({
          type: 'info',
          title:
            nextStatus === 'Yayında'
              ? 'İlan tekrar yayına alındı'
              : 'İlan yayından kaldırıldı',
          description: `"${target.title}" ilanının durumu güncellendi.`,
        });
        return {
          ...prev,
          jobs: prev.jobs.map((job) =>
            job.id === id ? { ...job, status: nextStatus } : job
          ),
        };
      });
    },
    [addToast]
  );

  const updateCandidateStatus = useCallback(
    (candidateId: string, status: CandidateStatus) => {
      setState((prev) => ({
        ...prev,
        candidates: prev.candidates.map((c) =>
          c.id === candidateId ? { ...c, status } : c
        ),
      }));
      addToast({
        type: 'success',
        title: 'Aday durumu güncellendi',
        description: `Aday "${status}" aşamasına taşındı.`,
      });
    },
    [addToast]
  );

  const updateCandidateCv = useCallback(
    (candidateId: string, cvFile: UploadedFile) => {
      setState((prev) => ({
        ...prev,
        candidates: prev.candidates.map((c) =>
          c.id === candidateId ? { ...c, cvFile } : c
        ),
      }));
      addToast({
        type: 'success',
        title: 'Aday CV belgesi güncellendi',
        description: `"${cvFile.name}" dosyası prototip önizlemesine eklendi.`,
      });
    },
    [addToast]
  );

  const inviteMatchedCandidate = useCallback(
    (candidateId: string) => {
      setState((prev) => ({
        ...prev,
        candidates: prev.candidates.map((c) =>
          c.id === candidateId
            ? {
                ...c,
                applied: true,
                appliedAt: c.appliedAt || new Date().toISOString().slice(0, 10),
                status: 'Mülakata davet edilenler',
              }
            : c
        ),
      }));
      addToast({
        type: 'success',
        title: 'Mülakat daveti gönderildi',
        description:
          'Aday "Adaylarım > Mülakata davet edilenler" listesine eklendi.',
      });
    },
    [addToast]
  );

  const updateSeekerProfile = useCallback(
    (profile: SeekerProfile) => {
      setState((prev) => ({
        ...prev,
        seekerProfile: profile,
      }));
      addToast({
        type: 'success',
        title: 'Profil güncellendi',
        description: 'Kariyer profilinizdeki değişiklikler kaydedildi.',
      });
    },
    [addToast]
  );

  const applyToJob = useCallback(
    (
      jobId: string,
      options?: {
        withInterview?: boolean;
        interviewType?: InterviewType;
      }
    ): { applicationId: string; interviewId?: string } | null => {
      const targetJob = state.jobs.find((j) => j.id === jobId);
      if (!targetJob) return null;

      const existing = state.applications.find((a) => a.jobId === jobId);
      if (existing) {
        addToast({
          type: 'info',
          title: 'Zaten başvurdunuz',
          description: `"${targetJob.title}" pozisyonuna daha önce başvuru yaptınız.`,
        });
        return null;
      }

      const nowStr = new Date().toISOString().slice(0, 10);
      const applicationId = `app-${Date.now()}`;
      const withInterview = Boolean(options?.withInterview);
      const chosenType: InterviewType =
        options?.interviewType ||
        targetJob.defaultInterviewType ||
        'Canlı konuşma simülasyonu';

      let createdInterview: PendingInterview | undefined;
      if (withInterview) {
        const deadlineDate = new Date();
        deadlineDate.setDate(deadlineDate.getDate() + 5);
        createdInterview = {
          id: `int-${Date.now()}`,
          applicationId,
          jobId: targetJob.id,
          companyName: targetJob.companyName,
          jobTitle: targetJob.title,
          interviewType: chosenType,
          deadline: deadlineDate.toISOString().slice(0, 10),
          remainingTimeLabel: '5 gün kaldı',
          durationMinutes: chosenType === 'Süreli yazılı mülakat' ? 20 : 15,
          questions: [
            `${targetJob.title} pozisyonuna başvurmanızdaki temel motivasyonunuz ve güçlü yönleriniz nelerdir?`,
            `Bu rolde öne çıkan ${
              targetJob.technicalSkills.slice(0, 2).join(' ve ') || 'temel teknik'
            } becerilerini gerçek bir projede nasıl uyguladınız?`,
            `${targetJob.companyName} gibi büyüyen bir ekipte önceliklendirme ve iş birliği yaklaşımınızı bir örnekle anlatır mısınız?`,
          ],
          completed: false,
          isDemoData: false,
        };
      }

      const newApplication: SeekerApplication = {
        id: applicationId,
        jobId: targetJob.id,
        jobTitle: targetJob.title,
        companyName: targetJob.companyName,
        companyLogo: targetJob.companyLogo,
        city: targetJob.city,
        workModel: targetJob.workModel,
        appliedAt: nowStr,
        status: withInterview ? 'Mülakat Bekleniyor' : 'Başvuru Alındı',
        pendingInterviewId: createdInterview?.id,
        isDemoData: false,
      };

      setState((prev) => {
        const updatedJobs = prev.jobs.map((j) =>
          j.id === jobId ? { ...j, applicantCount: j.applicantCount + 1 } : j
        );

        // If the job belongs to the current employer, also add seeker to Employer's Adaylarım
        let updatedCandidates = prev.candidates;
        if (targetJob.isOwnedByCurrentEmployer) {
          const sp = prev.seekerProfile;
          const initials = sp.fullName
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((p) => p[0].toUpperCase())
            .join('');

          updatedCandidates = [
            {
              id: `cand-live-${Date.now()}`,
              fullName: sp.fullName || 'KOBİK Adayı',
              avatarInitials: initials || 'KA',
              avatarUrl: sp.photoDataUrl,
              email: sp.email || 'aday@ornek.com',
              phone: sp.phone || 'Belirtilmedi',
              city: sp.city || 'İstanbul',
              targetJobId: targetJob.id,
              targetJobTitle: targetJob.title,
              applied: true,
              appliedAt: nowStr,
              status: 'Yeni başvuranlar',
              educationSummary:
                sp.educations[0]
                  ? `${sp.educations[0].school} — ${sp.educations[0].department} (${sp.educations[0].degree})`
                  : 'Eğitim bilgisi girilmedi',
              experienceSummary:
                sp.experiences[0]
                  ? `${sp.experiences[0].role} — ${sp.experiences[0].company}`
                  : 'Deneyim bilgisi girilmedi',
              technicalSkills: sp.technicalSkills,
              competencies: sp.competencies,
              match: {
                overall: 85,
                education: 88,
                experience: 82,
                technicalSkills: 86,
                competencies: 84,
                summary:
                  'Aday iş arayan paneli üzerinden başvuru yaptı. Puanlar prototip kapsamında örnek olarak hesaplanmıştır.',
              },
              cvFile: sp.cvFile || {
                name: 'Profil_Ozeti_CV.pdf',
                sizeLabel: '180 KB',
                type: 'pdf',
                uploadedAt: nowStr,
                previewText: `${sp.fullName} — İş Arayan Profili Özeti\nŞehir: ${sp.city}\nTeknik Beceriler: ${sp.technicalSkills.join(', ')}`,
              },
              isDemoData: false,
            },
            ...prev.candidates,
          ];
        }

        return {
          ...prev,
          jobs: updatedJobs,
          candidates: updatedCandidates,
          applications: [newApplication, ...prev.applications],
          pendingInterviews: createdInterview
            ? [createdInterview, ...prev.pendingInterviews]
            : prev.pendingInterviews,
        };
      });

      addToast({
        type: 'success',
        title: 'Başvurunuz alındı',
        description: withInterview
          ? `"${targetJob.title}" başvurunuz kaydedildi ve mülakat simülasyonu listenize eklendi.`
          : `"${targetJob.title}" pozisyonuna başvurunuz başarıyla iletildi.`,
      });

      return { applicationId, interviewId: createdInterview?.id };
    },
    [state.jobs, state.applications, addToast]
  );

  const completeInterviewSimulation = useCallback(
    (interviewId: string, answersSummary: string[]) => {
      setState((prev) => {
        const interview = prev.pendingInterviews.find(
          (i) => i.id === interviewId
        );
        if (!interview) return prev;

        const answeredCount = answersSummary.filter(
          (a) => a.trim().length > 0
        ).length;
        const sampleScore = Math.min(94, 78 + answeredCount * 4);

        const sampleResult = {
          completedAt: new Date().toISOString().slice(0, 10),
          interviewType: interview.interviewType,
          sampleScore,
          strengths: [
            'Sorulara yapılandırılmış ve pozisyon odağı yüksek yanıtlar verildi',
            'İletişim dili profesyonel, net ve çözüm odaklıydı',
            `${interview.interviewType} akışı zamanında tamamlandı`,
          ],
          improvementAreas: [
            'Örnek projelerde ölçülebilir etki ve sayısal sonuçlar daha fazla vurgulanabilir',
            'Teknik detaylarda alternatif çözüm yaklaşımlarına kısaca değinilebilir',
          ],
          summaryNote:
            'Prototip simülasyon çıktısıdır. Gerçek yapay zeka ses/metin değerlendirmesi yapılmamaktadır.',
        };

        return {
          ...prev,
          pendingInterviews: prev.pendingInterviews.map((item) =>
            item.id === interviewId ? { ...item, completed: true } : item
          ),
          applications: prev.applications.map((app) =>
            app.id === interview.applicationId ||
            app.pendingInterviewId === interviewId
              ? {
                  ...app,
                  status: 'Değerlendirildi',
                  interviewResult: sampleResult,
                }
              : app
          ),
        };
      });

      addToast({
        type: 'success',
        title: 'Mülakat simülasyonu tamamlandı',
        description:
          'Örnek değerlendirme özetiniz "Başvurularım" ekranına eklendi.',
      });
    },
    [addToast]
  );

  // Dynamically compute prototype match cards for Job Seeker based on active jobs + seeker skills
  const seekerMatches: SeekerJobMatch[] = useMemo(() => {
    const activeJobs = state.jobs.filter((j) => j.status === 'Yayında');
    const seekerSkillsLower = state.seekerProfile.technicalSkills.map((s) =>
      s.toLowerCase()
    );
    const seekerCompLower = state.seekerProfile.competencies.map((c) =>
      c.toLowerCase()
    );

    return activeJobs
      .map((job, idx) => {
        const skillOverlap = job.technicalSkills.filter((s) =>
          seekerSkillsLower.includes(s.toLowerCase())
        ).length;
        const compOverlap = job.competencies.filter((c) =>
          seekerCompLower.includes(c.toLowerCase())
        ).length;

        const technicalScore = Math.min(
          97,
          Math.max(
            62,
            Math.round(
              (skillOverlap / Math.max(1, job.technicalSkills.length)) * 45 + 52
            )
          )
        );
        const competencyScore = Math.min(
          95,
          Math.max(
            68,
            Math.round(
              (compOverlap / Math.max(1, job.competencies.length)) * 35 + 60
            )
          )
        );
        const educationScore =
          state.seekerProfile.educations.length > 0
            ? Math.min(96, 84 + ((idx * 3) % 11))
            : 65;
        const experienceScore =
          state.seekerProfile.experiences.length > 0
            ? Math.min(93, 78 + ((idx * 5) % 14))
            : 60;

        const overall = Math.round(
          technicalScore * 0.35 +
            experienceScore * 0.25 +
            educationScore * 0.2 +
            competencyScore * 0.2
        );

        return {
          id: `sm-${job.id}`,
          jobId: job.id,
          companyName: job.companyName,
          companyLogo: job.companyLogo,
          jobTitle: job.title,
          city: job.city,
          workModel: job.workModel,
          sector: job.sector,
          match: {
            overall,
            education: educationScore,
            experience: experienceScore,
            technicalSkills: technicalScore,
            competencies: competencyScore,
            summary:
              'Profilinizdeki beceri ve eğitim alanları ile ilan kriterleri karşılaştırılarak oluşturulan örnek eşleşme puanıdır (Gerçek AI analizi değildir).',
          },
          isDemoData: true,
        };
      })
      .sort((a, b) => b.match.overall - a.match.overall);
  }, [state.jobs, state.seekerProfile]);

  const value: AppContextValue = {
    state,
    toasts,
    addToast,
    dismissToast,
    login,
    register,
    logout,
    selectRole,
    resetPrototypeData,
    saveCompanyProfile,
    createJob,
    updateJob,
    deleteJob,
    toggleJobStatus,
    updateCandidateStatus,
    updateCandidateCv,
    inviteMatchedCandidate,
    updateSeekerProfile,
    applyToJob,
    completeInterviewSimulation,
    seekerMatches,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
