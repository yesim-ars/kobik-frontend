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
  InterviewFeedback,
  InterviewModuleType,
  InterviewType,
  JobPosting,
  PendingInterview,
  SampleInterviewResult,
  SeekerApplication,
  SeekerJobMatch,
  SeekerProfile,
  ToastMessage,
  UploadedFile,
  UserRole,
} from '../types';
import { STORAGE_KEYS } from '../config/theme';
import { createInitialAppState } from '../data/demoData';
import {
  buildPositionQuestionTemplates,
  generateAiInterviewReport,
  labelToModuleType,
  moduleTypeToLabel,
} from '../utils/interviewGenerator';
import { ToastContainer } from '../components/ui/ToastContainer';

interface CompleteInterviewPayload {
  positionTitle: string;
  jobDescription?: string;
  answers: string[];
  photoVerified: boolean;
  consentAcceptedAt: string;
  feedback?: InterviewFeedback;
}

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
  requestHrLiveInterview: (
    candidateId: string,
    options: {
      hrRepresentative: string;
      scheduledNote?: string;
      positionTitle?: string;
      jobDescription?: string;
    }
  ) => string | null;

  // Seeker Actions
  updateSeekerProfile: (profile: SeekerProfile) => void;
  applyToJob: (
    jobId: string,
    options?: {
      withInterview?: boolean;
      interviewType?: InterviewType;
    }
  ) => { applicationId: string; interviewId?: string } | null;
  createStandaloneInterview: (params: {
    moduleType: InterviewModuleType;
    positionTitle: string;
    jobDescription?: string;
    companyName?: string;
  }) => PendingInterview;
  completeInterviewSimulation: (
    interviewId: string,
    payload: CompleteInterviewPayload
  ) => SampleInterviewResult | null;
  saveInterviewFeedback: (
    interviewId: string,
    feedback: InterviewFeedback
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

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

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
        description:
          'Yeni ilanınız İş İlanlarım listesinde ve aday ekranında yayına alındı.',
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

  const requestHrLiveInterview = useCallback(
    (
      candidateId: string,
      options: {
        hrRepresentative: string;
        scheduledNote?: string;
        positionTitle?: string;
        jobDescription?: string;
      }
    ): string | null => {
      const candidate = state.candidates.find((c) => c.id === candidateId);
      if (!candidate) return null;

      const linkedJob = state.jobs.find((j) => j.id === candidate.targetJobId);
      const positionTitle =
        options.positionTitle?.trim() || candidate.targetJobTitle;
      const jobDescription =
        options.jobDescription?.trim() || linkedJob?.description || '';
      const companyName =
        state.companyProfile.name || linkedJob?.companyName || 'Şirketiniz';
      const interviewId = `int-hr-${Date.now()}`;
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + 4);
      const templates = buildPositionQuestionTemplates(
        positionTitle,
        jobDescription
      );

      const newHrInterview: PendingInterview = {
        id: interviewId,
        candidateId: candidate.id,
        jobId: candidate.targetJobId,
        companyName,
        jobTitle: positionTitle,
        jobDescription,
        moduleType: 'hr_live_interview',
        interviewType: 'İK ile canlı mülakat',
        requestedByEmployer: true,
        hrRepresentative:
          options.hrRepresentative.trim() || 'İnsan Kaynakları Temsilcisi',
        scheduledNote:
          options.scheduledNote?.trim() ||
          `${candidate.fullName} için işveren modülünden canlı İK görüşmesi talep edildi.`,
        deadline: deadlineDate.toISOString().slice(0, 10),
        remainingTimeLabel: '4 gün kaldı',
        durationMinutes: 20,
        questions: templates.map((t) => t.question),
        completed: false,
        isDemoData: false,
      };

      setState((prev) => ({
        ...prev,
        candidates: prev.candidates.map((c) =>
          c.id === candidateId
            ? {
                ...c,
                applied: true,
                appliedAt: c.appliedAt || new Date().toISOString().slice(0, 10),
                status: 'Mülakata davet edilenler',
                hrInterviewRequested: true,
                hrInterviewId: interviewId,
              }
            : c
        ),
        pendingInterviews: [newHrInterview, ...prev.pendingInterviews],
      }));

      addToast({
        type: 'success',
        title: 'İK ile canlı mülakat talep edildi',
        description: `${candidate.fullName} için "${positionTitle}" pozisyonu otomatik doldurularak mülakat modülüne eklendi.`,
      });

      return interviewId;
    },
    [state.candidates, state.jobs, state.companyProfile.name, addToast]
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
        'Görüntülü AI mülakatı';
      const moduleType = labelToModuleType(chosenType);

      let createdInterview: PendingInterview | undefined;
      if (withInterview) {
        const deadlineDate = new Date();
        deadlineDate.setDate(deadlineDate.getDate() + 5);
        const templates = buildPositionQuestionTemplates(
          targetJob.title,
          targetJob.description
        );
        createdInterview = {
          id: `int-${Date.now()}`,
          applicationId,
          jobId: targetJob.id,
          companyName: targetJob.companyName,
          jobTitle: targetJob.title,
          jobDescription: targetJob.description,
          moduleType,
          interviewType: chosenType,
          deadline: deadlineDate.toISOString().slice(0, 10),
          remainingTimeLabel: '5 gün kaldı',
          durationMinutes: moduleType === 'voice_interview' ? 15 : 20,
          questions: templates.map((t) => t.question),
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
              educationSummary: sp.educations[0]
                ? `${sp.educations[0].school} — ${sp.educations[0].department} (${sp.educations[0].degree})`
                : 'Eğitim bilgisi girilmedi',
              experienceSummary: sp.experiences[0]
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
          ? `"${targetJob.title}" başvurunuz kaydedildi ve mülakat oturumu listenize eklendi.`
          : `"${targetJob.title}" pozisyonuna başvurunuz başarıyla iletildi.`,
      });

      return { applicationId, interviewId: createdInterview?.id };
    },
    [state.jobs, state.applications, addToast]
  );

  const createStandaloneInterview = useCallback(
    (params: {
      moduleType: InterviewModuleType;
      positionTitle: string;
      jobDescription?: string;
      companyName?: string;
    }): PendingInterview => {
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + 3);
      const templates = buildPositionQuestionTemplates(
        params.positionTitle,
        params.jobDescription
      );
      const interview: PendingInterview = {
        id: `int-std-${Date.now()}`,
        companyName: params.companyName || 'KOBİK Mülakat Merkezi',
        jobTitle: params.positionTitle.trim(),
        jobDescription: params.jobDescription?.trim(),
        moduleType: params.moduleType,
        interviewType: moduleTypeToLabel(params.moduleType),
        deadline: deadlineDate.toISOString().slice(0, 10),
        remainingTimeLabel: 'Aktif oturum',
        durationMinutes: params.moduleType === 'voice_interview' ? 15 : 20,
        questions: templates.map((t) => t.question),
        completed: false,
        isDemoData: false,
      };

      setState((prev) => ({
        ...prev,
        pendingInterviews: [interview, ...prev.pendingInterviews],
      }));

      return interview;
    },
    []
  );

  const completeInterviewSimulation = useCallback(
    (
      interviewId: string,
      payload: CompleteInterviewPayload
    ): SampleInterviewResult | null => {
      const target = state.pendingInterviews.find((i) => i.id === interviewId);
      if (!target) return null;

      const report = generateAiInterviewReport({
        positionTitle: payload.positionTitle || target.jobTitle,
        companyName: target.companyName,
        jobDescription: payload.jobDescription || target.jobDescription,
        interviewType: target.interviewType,
        questions: target.questions,
        answers: payload.answers,
        photoVerified: payload.photoVerified,
        consentAcceptedAt: payload.consentAcceptedAt,
        feedback: payload.feedback,
      });

      setState((prev) => ({
        ...prev,
        pendingInterviews: prev.pendingInterviews.map((item) =>
          item.id === interviewId
            ? {
                ...item,
                jobTitle: payload.positionTitle || item.jobTitle,
                jobDescription: payload.jobDescription ?? item.jobDescription,
                completed: true,
                result: report,
              }
            : item
        ),
        applications: prev.applications.map((app) =>
          app.id === target.applicationId || app.pendingInterviewId === interviewId
            ? {
                ...app,
                status: 'Değerlendirildi',
                interviewResult: report,
              }
            : app
        ),
        candidates: prev.candidates.map((cand) =>
          cand.id === target.candidateId || cand.hrInterviewId === interviewId
            ? {
                ...cand,
                status: 'Değerlendirilenler',
                interviewResult: report,
              }
            : cand
        ),
      }));

      addToast({
        type: 'success',
        title: 'Mülakat tamamlandı ve AI analizi hazır',
        description:
          'Soru bazlı karşılaştırmalı değerlendirme raporunuz oluşturuldu.',
      });

      return report;
    },
    [state.pendingInterviews, addToast]
  );

  const saveInterviewFeedback = useCallback(
    (interviewId: string, feedback: InterviewFeedback) => {
      setState((prev) => ({
        ...prev,
        pendingInterviews: prev.pendingInterviews.map((item) =>
          item.id === interviewId && item.result
            ? { ...item, result: { ...item.result, feedback } }
            : item
        ),
        applications: prev.applications.map((app) =>
          app.pendingInterviewId === interviewId && app.interviewResult
            ? { ...app, interviewResult: { ...app.interviewResult, feedback } }
            : app
        ),
        candidates: prev.candidates.map((cand) =>
          cand.hrInterviewId === interviewId && cand.interviewResult
            ? { ...cand, interviewResult: { ...cand.interviewResult, feedback } }
            : cand
        ),
      }));

      if (!feedback.skipped) {
        addToast({
          type: 'success',
          title: 'Geri bildiriminiz alındı',
          description: 'Mülakat deneyimini iyileştirmemize katkı sağladığınız için teşekkürler.',
        });
      }
    },
    [addToast]
  );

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
    requestHrLiveInterview,
    updateSeekerProfile,
    applyToJob,
    createStandaloneInterview,
    completeInterviewSimulation,
    saveInterviewFeedback,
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
