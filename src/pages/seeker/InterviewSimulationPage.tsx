import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  Loader2,
  Mic,
  MicOff,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
  Video,
  VideoOff,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  InterviewModuleType,
  SampleInterviewResult,
} from '../../types';
import {
  buildPositionQuestionTemplates,
  moduleTypeToLabel,
} from '../../utils/interviewGenerator';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { FormField, inputBaseClass, inputErrorClass } from '../../components/ui/FormField';
import { InterviewAnalysisReport } from '../../components/interview/InterviewAnalysisReport';

type FlowStep =
  | 'position'
  | 'consent'
  | 'photo'
  | 'live'
  | 'generating'
  | 'satisfaction'
  | 'report';

type CameraState = 'idle' | 'loading' | 'active' | 'denied' | 'error';

const QUICK_POSITIONS = [
  {
    title: 'Muhasebe Uzmanı',
    description:
      'Genel muhasebe kayıtları, e-Fatura / e-Defter süreçleri, cari hesap mutabakatları ve aylık dönem sonu mali raporlamaları.',
  },
  {
    title: 'Frontend Geliştirici',
    description:
      'React ve TypeScript ile erişilebilir, hızlı ve sürdürülebilir web arayüzleri geliştirme ve tasarım sistemi yönetimi.',
  },
  {
    title: 'Veri Analisti',
    description:
      'SQL, Excel ve BI araçlarıyla operasyonel verilerin analizi, KPI takibi ve yönetim karar destek raporlamaları.',
  },
  {
    title: 'İnsan Kaynakları Uzmanı',
    description:
      'İşe alım, mülakat koordinasyonu, aday deneyimi ve çalışan gelişim süreçlerinin uçtan uca yönetimi.',
  },
];

const FEEDBACK_TAGS = [
  'Akış anlaşılırdı',
  'Sorular pozisyonla uyumluydu',
  'Ses/görüntü sorunsuzdu',
  'Süre yeterliydi',
  'Mobilde kullanımı rahattı',
];

const STEP_LIST = [
  { id: 'position', label: 'Pozisyon' },
  { id: 'consent', label: 'KVKK & Rıza' },
  { id: 'photo', label: 'Fotoğraf' },
  { id: 'live', label: 'Canlı Mülakat' },
  { id: 'satisfaction', label: 'Memnuniyet' },
  { id: 'report', label: 'AI Raporu' },
] as const;

function createFallbackPhotoDataUrl(candidateName: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.fillStyle = '#ECFDF3';
  ctx.fillRect(0, 0, 480, 360);
  ctx.fillStyle = '#15803D';
  ctx.beginPath();
  ctx.arc(240, 145, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(240, 295, 95, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  const initials = candidateName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
  ctx.fillText(initials || 'KA', 240, 158);
  ctx.fillStyle = '#14532D';
  ctx.font = '600 14px sans-serif';
  ctx.fillText('Doğrulama Fotoğrafı (Demo Kamera)', 240, 340);
  return canvas.toDataURL('image/png');
}

export const InterviewSimulationPage: React.FC = () => {
  const { id, mode } = useParams<{ id?: string; mode?: string }>();
  const navigate = useNavigate();
  const {
    state,
    createStandaloneInterview,
    completeInterviewSimulation,
    saveInterviewFeedback,
  } = useApp();

  const existingInterview = useMemo(
    () => (id ? state.pendingInterviews.find((i) => i.id === id) : undefined),
    [id, state.pendingInterviews]
  );

  const validStandaloneMode: InterviewModuleType | null =
    mode === 'voice_interview' ||
    mode === 'video_ai_interview' ||
    mode === 'hr_live_interview'
      ? mode
      : null;

  const activeModuleType: InterviewModuleType =
    existingInterview?.moduleType || validStandaloneMode || 'video_ai_interview';

  const isHrMode = activeModuleType === 'hr_live_interview';
  const isVideoMode =
    activeModuleType === 'video_ai_interview' || activeModuleType === 'hr_live_interview';
  const isEmployerPreFilled = Boolean(
    existingInterview?.requestedByEmployer || existingInterview?.jobTitle
  );

  const [sessionId, setSessionId] = useState<string | null>(
    existingInterview?.id || null
  );
  const [step, setStep] = useState<FlowStep>(
    existingInterview?.completed && existingInterview.result ? 'report' : 'position'
  );

  // Step 1: Position & Job Description
  const [positionTitle, setPositionTitle] = useState<string>(
    existingInterview?.jobTitle || ''
  );
  const [jobDescription, setJobDescription] = useState<string>(
    existingInterview?.jobDescription || ''
  );
  const [positionError, setPositionError] = useState('');

  // Step 2: KVKK & Explicit Consent
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [explicitConsentAccepted, setExplicitConsentAccepted] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [consentAcceptedAt, setConsentAcceptedAt] = useState('');

  // Step 3: Photo Verification
  const [cameraState, setCameraState] = useState<CameraState>('idle');
  const [cameraErrorMsg, setCameraErrorMsg] = useState('');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const photoStreamRef = useRef<MediaStream | null>(null);

  // Step 4: Live Interview
  const [questions, setQuestions] = useState<string[]>(
    existingInterview?.questions || []
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() =>
    existingInterview ? existingInterview.questions.map(() => '') : []
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(
    (existingInterview?.durationMinutes || (activeModuleType === 'voice_interview' ? 15 : 20)) *
      60
  );
  const [isRecording, setIsRecording] = useState(false);
  const [micPermissionDenied, setMicPermissionDenied] = useState(false);
  const [cameraMuted, setCameraMuted] = useState(false);
  const [hrConnecting, setHrConnecting] = useState(false);
  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const liveStreamRef = useRef<MediaStream | null>(null);

  // Step 5: Optional Satisfaction
  const [rating, setRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [feedbackComment, setFeedbackComment] = useState('');

  // Step 6: Completed Report
  const [completedReport, setCompletedReport] =
    useState<SampleInterviewResult | null>(existingInterview?.result || null);

  const stopPhotoStream = () => {
    if (photoStreamRef.current) {
      photoStreamRef.current.getTracks().forEach((t) => t.stop());
      photoStreamRef.current = null;
    }
  };

  const stopLiveStream = () => {
    if (liveStreamRef.current) {
      liveStreamRef.current.getTracks().forEach((t) => t.stop());
      liveStreamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopPhotoStream();
      stopLiveStream();
    };
  }, []);

  // Countdown timer during live step
  useEffect(() => {
    if (step !== 'live') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step]);

  // Attach live camera preview in video/HR live mode
  useEffect(() => {
    if (step !== 'live') {
      stopLiveStream();
      return;
    }

    if (isHrMode) {
      setHrConnecting(true);
      const t = window.setTimeout(() => setHrConnecting(false), 750);
      return () => window.clearTimeout(t);
    }
  }, [step, isHrMode]);

  useEffect(() => {
    if (step !== 'live' || !isVideoMode || cameraMuted) {
      stopLiveStream();
      return;
    }
    let cancelled = false;
    if (navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: 'user' }, audio: false })
        .then((stream) => {
          if (cancelled) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          liveStreamRef.current = stream;
          if (liveVideoRef.current) {
            liveVideoRef.current.srcObject = stream;
          }
        })
        .catch(() => {
          // Graceful fallback card shown when camera is unavailable
        });
    }
    return () => {
      cancelled = true;
      stopLiveStream();
    };
  }, [step, isVideoMode, cameraMuted]);

  // Invalid ID fallback
  if (id && !existingInterview) {
    return (
      <EmptyState
        icon={<Sparkles className="w-6 h-6" />}
        title="Mülakat oturumu bulunamadı"
        description="Seçtiğiniz mülakat kaydı mevcut değil veya kaldırılmış olabilir."
        action={
          <Button
            variant="primary"
            onClick={() => navigate('/is-arayan/mulakatlar')}
          >
            Mülakat Merkezine Dön
          </Button>
        }
      />
    );
  }

  // Step 1 handler
  const handleContinueFromPosition = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPos = positionTitle.trim();
    if (cleanedPos.length < 2) {
      setPositionError(
        'Lütfen mülakata gireceğiniz pozisyon adını girin (ör. Muhasebe Uzmanı).'
      );
      return;
    }
    setPositionError('');
    setStep('consent');
  };

  // Step 2 handler
  const handleContinueFromConsent = () => {
    if (!kvkkAccepted || !explicitConsentAccepted) {
      setConsentError(
        'Devam edebilmek için hem KVKK Aydınlatma Metni hem de Açık Rıza onay kutularını işaretlemeniz gerekir.'
      );
      return;
    }
    setConsentError('');
    setConsentAcceptedAt(new Date().toISOString());
    setStep('photo');
  };

  // Step 3 camera handlers
  const handleStartCamera = async () => {
    setCameraErrorMsg('');
    setCapturedPhoto(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('error');
      setCameraErrorMsg(
        'Tarayıcınız kamera erişimini desteklemiyor. Devam etmek için demo kimlik fotoğrafı oluşturabilirsiniz.'
      );
      return;
    }

    setCameraState('loading');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      photoStreamRef.current = stream;
      setCameraState('active');
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 60);
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setCameraState('denied');
        setCameraErrorMsg(
          'Kamera izni reddedildi. Tarayıcı izinlerinden kamerayı etkinleştirip tekrar deneyebilir veya prototip doğrulama fotoğrafı ile devam edebilirsiniz.'
        );
      } else {
        setCameraState('error');
        setCameraErrorMsg(
          'Kamera cihazı bulunamadı veya başka bir uygulama tarafından kullanılıyor.'
        );
      }
    }
  };

  const handleCapturePhoto = () => {
    const videoEl = videoRef.current;
    if (videoEl && videoEl.videoWidth > 0) {
      const canvas = document.createElement('canvas');
      canvas.width = videoEl.videoWidth;
      canvas.height = videoEl.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
        setCapturedPhoto(canvas.toDataURL('image/jpeg', 0.85));
      }
    } else {
      setCapturedPhoto(
        createFallbackPhotoDataUrl(
          state.seekerProfile.fullName || state.user?.fullName || 'Aday'
        )
      );
    }
    stopPhotoStream();
    setCameraState('idle');
  };

  const handleCaptureDemoPhoto = () => {
    stopPhotoStream();
    setCameraErrorMsg('');
    setCameraState('idle');
    setCapturedPhoto(
      createFallbackPhotoDataUrl(
        state.seekerProfile.fullName || state.user?.fullName || 'Aday'
      )
    );
  };

  const handleRetakePhoto = () => {
    setCapturedPhoto(null);
    handleStartCamera();
  };

  const handleConfirmPhotoAndStart = () => {
    if (!capturedPhoto) return;
    stopPhotoStream();

    let activeId = sessionId;
    let activeQuestions = questions;

    if (!activeId) {
      const created = createStandaloneInterview({
        moduleType: activeModuleType,
        positionTitle: positionTitle.trim(),
        jobDescription: jobDescription.trim(),
      });
      activeId = created.id;
      activeQuestions = created.questions;
      setSessionId(created.id);
      setQuestions(created.questions);
      setAnswers(created.questions.map(() => ''));
    } else if (activeQuestions.length === 0) {
      const generated = buildPositionQuestionTemplates(
        positionTitle.trim(),
        jobDescription.trim()
      ).map((q) => q.question);
      activeQuestions = generated;
      setQuestions(generated);
      setAnswers(generated.map(() => ''));
    }

    setCurrentIdx(0);
    setStep('live');
  };

  // Step 4 mic & live answer handlers
  const updateCurrentAnswer = (text: string) => {
    setAnswers((prev) => prev.map((a, i) => (i === currentIdx ? text : a)));
  };

  const toggleVoiceRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      const templates = buildPositionQuestionTemplates(
        positionTitle,
        jobDescription
      );
      const suggested =
        templates[currentIdx]?.sampleAnswer ||
        'Bu pozisyondaki sorumluluklara paralel olarak önceki projelerimde düzenli kontrol ve şeffaf ekip iletişimiyle ölçülebilir sonuçlar elde ettim.';
      if (!(answers[currentIdx] || '').trim()) {
        updateCurrentAnswer(suggested);
      }
      return;
    }

    setMicPermissionDenied(false);
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
        setIsRecording(true);
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setMicPermissionDenied(true);
        } else {
          setIsRecording(true);
        }
      }
    } else {
      setIsRecording(true);
    }
  };

  const handleFinishLiveInterview = () => {
    setIsRecording(false);
    stopLiveStream();
    setStep('generating');

    window.setTimeout(() => {
      if (sessionId) {
        const report = completeInterviewSimulation(sessionId, {
          positionTitle: positionTitle.trim(),
          jobDescription: jobDescription.trim(),
          answers,
          photoVerified: Boolean(capturedPhoto),
          consentAcceptedAt: consentAcceptedAt || new Date().toISOString(),
        });
        if (report) {
          setCompletedReport(report);
        }
      }
      setStep('satisfaction');
    }, 900);
  };

  // Step 5 satisfaction handlers
  const toggleFeedbackTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmitSatisfaction = () => {
    const feedback = {
      rating: rating || 5,
      tags: selectedTags,
      comment: feedbackComment.trim() || undefined,
      skipped: false,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    if (sessionId) {
      saveInterviewFeedback(sessionId, feedback);
    }
    if (completedReport) {
      setCompletedReport({ ...completedReport, feedback });
    }
    setStep('report');
  };

  const handleSkipSatisfaction = () => {
    const feedback = {
      rating: 0,
      tags: [],
      skipped: true,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    if (sessionId) {
      saveInterviewFeedback(sessionId, feedback);
    }
    setStep('report');
  };

  const currentStepIndex = (() => {
    if (step === 'generating') return 3;
    return STEP_LIST.findIndex((s) => s.id === step);
  })();

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(
    2,
    '0'
  )}:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Navigation & Mode Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            stopPhotoStream();
            stopLiveStream();
            navigate('/is-arayan/mulakatlar');
          }}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Mülakat Merkezine Dön
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary" dot>
            {moduleTypeToLabel(activeModuleType)}
          </Badge>
          {step === 'live' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#DCECE2] text-sm font-bold text-[#1F2924] tabular-nums">
              <Clock className="w-4 h-4 text-[#15803D]" />
              {formattedTime}
            </span>
          )}
        </div>
      </div>

      {/* Clear Step Progress Bar (Mobile & Desktop friendly) */}
      <Card padding="sm">
        <ol
          className="flex items-center gap-2 overflow-x-auto pb-0.5"
          aria-label="Mülakat adımları"
        >
          {STEP_LIST.map((item, idx) => {
            const isDone = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            return (
              <li
                key={item.id}
                className="flex items-center gap-2 shrink-0"
              >
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-[#15803D] text-white'
                      : isDone
                      ? 'bg-[#ECFDF3] text-[#14532D] border border-[#BBE9CE]'
                      : 'bg-[#F4F7F5] text-[#5F6D66]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full text-[10px] font-bold inline-flex items-center justify-center ${
                      isCurrent
                        ? 'bg-white text-[#15803D]'
                        : isDone
                        ? 'bg-[#15803D] text-white'
                        : 'bg-white text-[#5F6D66]'
                    }`}
                  >
                    {isDone ? '✓' : idx + 1}
                  </span>
                  <span>{item.label}</span>
                </div>
                {idx < STEP_LIST.length - 1 && (
                  <span
                    className="w-4 h-px bg-[#DCECE2] hidden sm:inline-block"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </Card>

      {/* STEP 1: POSITION & JOB DESCRIPTION (Mobile-First Intake) */}
      {step === 'position' && (
        <div className="max-w-xl mx-auto">
          <Card padding="lg" className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary">Adım 1 / 4 • Mülakat Öncesi</Badge>
                {existingInterview?.requestedByEmployer && (
                  <Badge variant="success" dot>
                    İşveren Kaydından Otomatik Dolduruldu
                  </Badge>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1F2924]">
                Hangi pozisyon için mülakata giriyorsunuz?
              </h1>
              <p className="text-xs sm:text-sm text-[#5F6D66] leading-relaxed">
                Pozisyon adı ve iş tanımı, sorulacak soruları ve mülakat sonrası
                “Biz ne aradık?” değerlendirme kriterlerini belirlemek için
                kullanılır.
              </p>
            </div>

            {existingInterview?.requestedByEmployer && (
              <div className="p-3.5 rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] flex items-start gap-2.5 text-xs text-[#14532D]">
                <UserCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#15803D]" />
                <div>
                  <p className="font-bold">
                    {existingInterview.companyName} — İK Canlı Mülakat Daveti
                  </p>
                  <p className="text-[#37433D] mt-0.5">
                    {existingInterview.hrRepresentative
                      ? `Görüşme Sorumlusu: ${existingInterview.hrRepresentative}. `
                      : ''}
                    Pozisyon bilgisi işveren modülünden otomatik olarak
                    getirildi.
                  </p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleContinueFromPosition}
              className="space-y-4"
              noValidate
            >
              <FormField
                label="Pozisyon Adı"
                htmlFor="interview-position-title"
                required
                error={positionError}
                helperText="Mülakat sorularınız bu pozisyona göre hazırlanır."
              >
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-[#15803D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="interview-position-title"
                    type="text"
                    value={positionTitle}
                    onChange={(e) => {
                      setPositionTitle(e.target.value);
                      if (positionError) setPositionError('');
                    }}
                    placeholder="Örn. Muhasebe Uzmanı"
                    className={`${
                      positionError ? inputErrorClass : inputBaseClass
                    } pl-10 py-3 text-base font-semibold`}
                  />
                </div>
              </FormField>

              {!isEmployerPreFilled && (
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#5F6D66]">
                    Hızlı pozisyon seçimi:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_POSITIONS.map((qp) => (
                      <button
                        key={qp.title}
                        type="button"
                        onClick={() => {
                          setPositionTitle(qp.title);
                          setJobDescription(qp.description);
                          setPositionError('');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          positionTitle === qp.title
                            ? 'bg-[#15803D] text-white border-[#15803D]'
                            : 'bg-[#FFFDF8] text-[#1F2924] border-[#DCECE2] hover:border-[#15803D] hover:text-[#14532D]'
                        }`}
                      >
                        {qp.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <FormField
                label="İş Tanımı / Rol Özeti"
                htmlFor="interview-job-desc"
                helperText="İsteğe bağlı — Sorumlulukları eklerseniz değerlendirme kriterleri daha isabetli olur."
              >
                <textarea
                  id="interview-job-desc"
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Örn. Aylık dönem sonu kapanış, e-Fatura/e-Defter takibi, cari hesap mutabakatı ve finansal raporlama..."
                  className={inputBaseClass}
                />
              </FormField>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="text-xs text-[#5F6D66]">
                  Sıradaki adım: <strong>KVKK ve Açık Rıza Onayı</strong>
                </span>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  KVKK ve Onay Adımına Geç
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* STEP 2: KVKK & EXPLICIT CONSENT */}
      {step === 'consent' && (
        <div className="max-w-2xl mx-auto">
          <Card padding="lg" className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="primary">Adım 2 / 4 • Yasal Bilgilendirme</Badge>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1F2924]">
                KVKK Bilgilendirme ve Açık Rıza Onayları
              </h1>
              <p className="text-xs sm:text-sm text-[#5F6D66] leading-relaxed">
                <strong>{positionTitle}</strong> mülakatı için kayıt veya canlı
                görüşme başlamadan önce aşağıdaki iki metni ayrı ayrı inceleyip
                onaylamanız gerekir. Onay verilmeden kayıt başlatılmaz.
              </p>
            </div>

            {consentError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECDCA] flex items-start gap-2.5 text-xs text-[#B42318]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-semibold">{consentError}</span>
              </div>
            )}

            {/* Document 1: KVKK Aydınlatma Metni */}
            <div className="rounded-2xl border border-[#DCECE2] bg-[#FFFDF8] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#1F2924]">
                  <FileCheck2 className="w-4 h-4 text-[#15803D]" />
                  <span>1. KVKK Aydınlatma Metni</span>
                </div>
                <Badge variant={kvkkAccepted ? 'success' : 'warning'} dot>
                  {kvkkAccepted ? 'Onaylandı' : 'Onay Bekleniyor (Zorunlu)'}
                </Badge>
              </div>

              <div className="max-h-32 overflow-y-auto rounded-xl bg-white border border-[#DCECE2] p-3 text-xs text-[#37433D] leading-relaxed space-y-1.5">
                <p>
                  6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”)
                  uyarınca; ad-soyad, iletişim bilgileri, başvurulan pozisyon (
                  <strong>{positionTitle}</strong>) ve mülakat yanıtlarınız
                  yalnızca işe alım ve kariyer değerlendirme süreçlerinin
                  yürütülmesi amacıyla işlenir.
                </p>
                <p>
                  Verileriniz yetkisiz üçüncü taraflarla paylaşılmaz; ilgili
                  işe alım süreci tamamlandıktan sonra yasal saklama süreleri
                  çerçevesinde muhafaza edilir veya talebiniz üzerine silinir.
                  KVKK Madde 11 kapsamındaki haklarınızı dilediğiniz zaman
                  kullanabilirsiniz.
                </p>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#1F2924]">
                <input
                  type="checkbox"
                  checked={kvkkAccepted}
                  onChange={(e) => {
                    setKvkkAccepted(e.target.checked);
                    if (consentError) setConsentError('');
                  }}
                  className="mt-0.5 w-4 h-4 accent-[#15803D] cursor-pointer shrink-0"
                />
                <span className="font-semibold">
                  KVKK Aydınlatma Metnini okudum ve anladım.{' '}
                  <span className="text-[#B42318]">*</span>
                </span>
              </label>
            </div>

            {/* Document 2: Açık Rıza Metni */}
            <div className="rounded-2xl border border-[#DCECE2] bg-[#FFFDF8] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#1F2924]">
                  <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                  <span>
                    2. Kayıt, Anlık Fotoğraf ve AI Analiz Açık Rıza Metni
                  </span>
                </div>
                <Badge
                  variant={explicitConsentAccepted ? 'success' : 'warning'}
                  dot
                >
                  {explicitConsentAccepted
                    ? 'Onaylandı'
                    : 'Onay Bekleniyor (Zorunlu)'}
                </Badge>
              </div>

              <div className="max-h-32 overflow-y-auto rounded-xl bg-white border border-[#DCECE2] p-3 text-xs text-[#37433D] leading-relaxed space-y-1.5">
                <p>
                  <strong>{moduleTypeToLabel(activeModuleType)}</strong>{' '}
                  oturumu başlamadan önce kimlik doğrulama amaçlı anlık fotoğraf
                  çekilmesine, mülakat boyunca verilen sesli/görüntülü yanıtların
                  metne dönüştürülmesine ve yalnızca pozisyon uygunluğu açısından
                  AI destekli ön değerlendirme raporu oluşturulmasına açık rıza
                  veriyorum.
                </p>
                <p>
                  Rızamı vermemem halinde mülakat kaydının başlamayacağını ve
                  verdiğim rızayı süreç sonrasında geri çekme hakkım bulunduğunu
                  biliyorum.
                </p>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#1F2924]">
                <input
                  type="checkbox"
                  checked={explicitConsentAccepted}
                  onChange={(e) => {
                    setExplicitConsentAccepted(e.target.checked);
                    if (consentError) setConsentError('');
                  }}
                  className="mt-0.5 w-4 h-4 accent-[#15803D] cursor-pointer shrink-0"
                />
                <span className="font-semibold">
                  Anlık kimlik fotoğrafı, mülakat kaydı ve AI analiz süreci için
                  açık rıza veriyorum.{' '}
                  <span className="text-[#B42318]">*</span>
                </span>
              </label>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                onClick={() => setStep('position')}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Pozisyona Dön
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={!kvkkAccepted || !explicitConsentAccepted}
                onClick={handleContinueFromConsent}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Fotoğraf Doğrulamasına Geç
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 3: INSTANT PHOTO VERIFICATION */}
      {step === 'photo' && (
        <div className="max-w-xl mx-auto">
          <Card padding="lg" className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="primary">Adım 3 / 4 • Anlık Kimlik Fotoğrafı</Badge>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1F2924]">
                Mülakat öncesi anlık fotoğraf çekin
              </h1>
              <p className="text-xs sm:text-sm text-[#5F6D66] leading-relaxed">
                Canlı mülakat başlamadan hemen önce yüzünüzün net göründüğü bir
                anlık fotoğraf çekip onaylayın. Dilerseniz fotoğrafı yeniden
                çekebilirsiniz.
              </p>
            </div>

            {/* Camera / Preview Frame */}
            <div className="rounded-2xl border border-[#DCECE2] bg-[#FFFDF8] overflow-hidden">
              {capturedPhoto ? (
                <div className="relative bg-[#1F2924] aspect-[4/3] flex items-center justify-center">
                  <img
                    src={capturedPhoto}
                    alt="Çekilen anlık doğrulama fotoğrafı"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Fotoğraf Çekildi
                  </span>
                </div>
              ) : cameraState === 'active' ? (
                <div className="relative bg-[#1F2924] aspect-[4/3] flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-44 h-56 rounded-full border-2 border-dashed border-[#86EFAC]/90" />
                  </div>
                </div>
              ) : cameraState === 'loading' ? (
                <div className="aspect-[4/3] flex flex-col items-center justify-center gap-2.5 p-6 text-center">
                  <Loader2 className="w-8 h-8 text-[#15803D] animate-spin" />
                  <p className="text-sm font-semibold text-[#1F2924]">
                    Kamera başlatılıyor...
                  </p>
                </div>
              ) : cameraState === 'denied' || cameraState === 'error' ? (
                <div className="aspect-[4/3] flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#FEF6E7]/60">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] text-[#B42318] flex items-center justify-center">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 max-w-sm">
                    <p className="text-sm font-bold text-[#1F2924]">
                      {cameraState === 'denied'
                        ? 'Kamera İzni Reddedildi'
                        : 'Kamera Kullanılamıyor'}
                    </p>
                    <p className="text-xs text-[#4B5851] leading-relaxed">
                      {cameraErrorMsg}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleStartCamera}
                    >
                      Tekrar Dene
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleCaptureDemoPhoto}
                    >
                      Demo Kamera ile Fotoğraf Çek
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center">
                    <Camera className="w-7 h-7" />
                  </div>
                  <div className="space-y-1 max-w-xs">
                    <p className="text-sm font-bold text-[#1F2924]">
                      Kamera Hazır Bekliyor
                    </p>
                    <p className="text-xs text-[#5F6D66]">
                      Aydınlık bir ortamda yüzünüzü çerçeveye ortalayarak anlık
                      fotoğrafınızı çekin.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <Button
                      variant="primary"
                      onClick={handleStartCamera}
                      leftIcon={<Camera className="w-4 h-4" />}
                    >
                      Kamerayı Aç
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCaptureDemoPhoto}
                    >
                      Demo Fotoğraf Çek
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Capture / Retake Controls */}
            {cameraState === 'active' && !capturedPhoto && (
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleCapturePhoto}
                leftIcon={<Camera className="w-4 h-4" />}
              >
                Fotoğraf Çek
              </Button>
            )}

            {capturedPhoto && (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={handleRetakePhoto}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Yeniden Çek
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleConfirmPhotoAndStart}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Onayla ve Canlı Mülakata Geç
                </Button>
              </div>
            )}

            <div className="pt-2 border-t border-[#DCECE2] flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  stopPhotoStream();
                  setStep('consent');
                }}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                KVKK Adımına Dön
              </Button>
              <span className="text-xs text-[#5F6D66]">
                Fotoğraf onaylanmadan mülakat başlamaz
              </span>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 4: LIVE INTERVIEW */}
      {step === 'live' && (
        <div className="space-y-4">
          {/* Position Header + Question Stepper */}
          <Card variant="green" padding="md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#15803D]">
                  {existingInterview?.companyName || 'KOBİK Canlı Mülakat'} •{' '}
                  {moduleTypeToLabel(activeModuleType)}
                </p>
                <h1 className="text-lg font-bold text-[#1F2924]">
                  {positionTitle}
                </h1>
              </div>

              <div className="flex items-center gap-1.5">
                {questions.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setIsRecording(false);
                      setCurrentIdx(idx);
                    }}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      idx === currentIdx
                        ? 'bg-[#15803D] text-white'
                        : answers[idx]?.trim()
                        ? 'bg-white text-[#14532D] border border-[#15803D]'
                        : 'bg-white text-[#5F6D66] border border-[#BBE9CE]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* HR Connecting Loading State */}
          {isHrMode && hrConnecting ? (
            <Card padding="lg" className="py-14 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-[#15803D] animate-spin mx-auto" />
              <p className="text-base font-bold text-[#1F2924]">
                İK temsilcisiyle canlı bağlantı kuruluyor...
              </p>
              <p className="text-xs text-[#5F6D66]">
                {existingInterview?.hrRepresentative ||
                  'İnsan Kaynakları Uzmanı'}{' '}
                odaya katılıyor.
              </p>
            </Card>
          ) : (
            <Card padding="lg" className="space-y-5">
              {/* Video / Voice Live Stage */}
              {isVideoMode ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left: AI Interviewer or HR Representative */}
                  <div className="rounded-2xl bg-[#ECFDF3] border border-[#BBE9CE] p-5 flex flex-col justify-between min-h-[210px]">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="success" dot>
                        {isHrMode ? 'İK Canlı Bağlantı Aktif' : 'AI Mülakatçısı Aktif'}
                      </Badge>
                      <span className="text-[11px] font-semibold text-[#14532D]">
                        Soru {currentIdx + 1}/{questions.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5 my-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                        {isHrMode ? (
                          <Users className="w-7 h-7" />
                        ) : (
                          <Sparkles className="w-7 h-7" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1F2924]">
                          {isHrMode
                            ? existingInterview?.hrRepresentative ||
                              'İK Temsilcisi'
                            : 'KOBİK Yapay Zekâ Mülakatçısı'}
                        </p>
                        <p className="text-xs text-[#4B5851] mt-0.5">
                          {isRecording
                            ? 'Yanıtınızı canlı olarak dinliyor ve metne aktarıyor...'
                            : 'Sıradaki pozisyon sorusu hazır. Mikrofonu açarak yanıtlayabilirsiniz.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 h-6" aria-hidden="true">
                      {[8, 16, 22, 14, 20, 18, 10, 16].map((h, i) => (
                        <span
                          key={i}
                          className={`w-1.5 rounded-full transition-all ${
                            isRecording ? 'bg-[#15803D]' : 'bg-[#BBE9CE]'
                          }`}
                          style={{ height: isRecording ? `${h}px` : '6px' }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right: Candidate Camera Preview */}
                  <div className="rounded-2xl bg-[#1F2924] border border-[#DCECE2] overflow-hidden relative min-h-[210px] flex items-center justify-center">
                    {!cameraMuted ? (
                      <video
                        ref={liveVideoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover absolute inset-0"
                      />
                    ) : null}

                    {(cameraMuted || !liveStreamRef.current) && capturedPhoto && (
                      <img
                        src={capturedPhoto}
                        alt="Aday önizleme"
                        className={`w-full h-full object-cover absolute inset-0 ${
                          cameraMuted ? 'opacity-25' : 'opacity-90'
                        }`}
                      />
                    )}

                    <div className="relative z-10 mt-auto w-full p-3 bg-[#1F2924]/70 flex items-center justify-between gap-2 text-white">
                      <span className="text-xs font-semibold truncate">
                        {state.seekerProfile.fullName || 'Aday'} (Siz)
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setCameraMuted((prev) => !prev)}
                          aria-label={cameraMuted ? 'Kamerayı aç' : 'Kamerayı kapat'}
                          className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
                        >
                          {cameraMuted ? (
                            <VideoOff className="w-4 h-4" />
                          ) : (
                            <Video className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Audio-Only Voice Interview Stage */
                <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#DCECE2] flex flex-col items-center text-center gap-3.5">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
                      isRecording
                        ? 'bg-[#15803D] text-white'
                        : 'bg-[#ECFDF3] text-[#15803D]'
                    }`}
                  >
                    {isRecording ? (
                      <Volume2 className="w-8 h-8" />
                    ) : (
                      <Mic className="w-8 h-8" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#1F2924]">
                      {isRecording
                        ? 'Sesli Yanıt Kaydediliyor...'
                        : 'Yalnızca Sesli Mülakat Modu — Kamera Kapalı'}
                    </p>
                    <p className="text-xs text-[#5F6D66]">
                      Soruyu sesli olarak yanıtlamak için mikrofona basın;
                      durdurduğunuzda konuşma metni aşağıya eklenir.
                    </p>
                  </div>
                  <div
                    className="flex items-end justify-center gap-1.5 h-7"
                    aria-hidden="true"
                  >
                    {[12, 22, 28, 18, 26, 20, 14, 24, 16].map((h, i) => (
                      <span
                        key={i}
                        className={`w-1.5 rounded-full transition-all duration-200 ${
                          isRecording ? 'bg-[#15803D]' : 'bg-[#BBE9CE]'
                        }`}
                        style={{ height: isRecording ? `${h}px` : '8px' }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Current Question */}
              <div className="space-y-2 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">
                    Soru {currentIdx + 1} / {questions.length}
                  </Badge>
                  <span className="text-xs text-[#5F6D66]">
                    {answers[currentIdx]?.trim()
                      ? 'Yanıt kaydedildi'
                      : 'Yanıt bekleniyor'}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-[#1F2924] leading-snug">
                  {questions[currentIdx]}
                </h2>
              </div>

              {/* Mic Permission Denied Alert */}
              {micPermissionDenied && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FEF6E7] border border-[#F7DFB2] flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span className="text-[#925808] font-medium">
                    Mikrofon izni reddedildi. Tarayıcıdan izin verebilir veya
                    yanıtınızı aşağıdaki metin alanına yazarak devam
                    edebilirsiniz.
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setMicPermissionDenied(false);
                      setIsRecording(true);
                    }}
                  >
                    Simülasyonla Devam Et
                  </Button>
                </div>
              )}

              {/* Voice Control Button */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant={isRecording ? 'danger' : 'primary'}
                  onClick={toggleVoiceRecording}
                  leftIcon={
                    isRecording ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )
                  }
                >
                  {isRecording
                    ? 'Konuşmayı Bitir ve Metne Aktar'
                    : 'Sesli Yanıtı Başlat'}
                </Button>
                <span className="text-xs text-[#5F6D66]">
                  Dilerseniz yanıt metnini aşağıdan doğrudan düzenleyebilirsiniz.
                </span>
              </div>

              {/* Live Transcript / Response Box */}
              <div className="space-y-1.5">
                <label
                  htmlFor="live-answer-box"
                  className="block text-xs font-bold text-[#1F2924]"
                >
                  Yanıt Dökümü (AI analizinde “Sen ne söyledin?” alanında
                  kullanılır)
                </label>
                <textarea
                  id="live-answer-box"
                  rows={4}
                  value={answers[currentIdx] || ''}
                  onChange={(e) => updateCurrentAnswer(e.target.value)}
                  placeholder="Sesli yanıtınızı başlattığınızda metin buraya eklenir veya doğrudan yazabilirsiniz..."
                  className="w-full rounded-xl border border-[#DCECE2] bg-[#FFFDF8] px-4 py-3 text-sm text-[#1F2924] placeholder:text-[#5F6D66] leading-relaxed"
                />
              </div>

              {/* Navigation Footer */}
              <div className="pt-4 border-t border-[#DCECE2] flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="outline"
                  disabled={currentIdx === 0}
                  onClick={() => {
                    setIsRecording(false);
                    setCurrentIdx((i) => Math.max(0, i - 1));
                  }}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Önceki Soru
                </Button>

                {currentIdx < questions.length - 1 ? (
                  <Button
                    variant="primary"
                    onClick={() => {
                      setIsRecording(false);
                      setCurrentIdx((i) => i + 1);
                    }}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Sonraki Soru
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleFinishLiveInterview}
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    Mülakatı Bitir ve Analiz Oluştur
                  </Button>
                )}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* GENERATING LOADING STATE */}
      {step === 'generating' && (
        <Card padding="lg" className="py-16 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center mx-auto">
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <h2 className="text-lg font-bold text-[#1F2924]">
            AI Analiz Raporunuz Hazırlanıyor...
          </h2>
          <p className="text-xs sm:text-sm text-[#5F6D66] max-w-md mx-auto">
            <strong>{positionTitle}</strong> kriterleri ile verdiğiniz yanıtlar
            soru bazlı karşılaştırılıyor.
          </p>
        </Card>
      )}

      {/* STEP 5: OPTIONAL SATISFACTION SCREEN */}
      {step === 'satisfaction' && (
        <div className="max-w-xl mx-auto">
          <Card padding="lg" className="space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <Badge variant="success">Mülakat Tamamlandı • İsteğe Bağlı</Badge>
              <h1 className="text-xl font-bold text-[#1F2924]">
                Mülakat deneyiminiz nasıldı?
              </h1>
              <p className="text-xs sm:text-sm text-[#5F6D66]">
                Kısa geri bildiriminizi paylaşabilir veya bu adımı atlayarak
                doğrudan AI analiz raporunuzu inceleyebilirsiniz.
              </p>
            </div>

            {/* 1-5 Rating */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1F2924] text-center">
                Genel Memnuniyet Puanı
              </p>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((num) => {
                  const active = rating === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className={`py-2.5 rounded-xl border text-sm font-bold flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#15803D] text-white border-[#15803D]'
                          : 'bg-[#FFFDF8] text-[#1F2924] border-[#DCECE2] hover:border-[#15803D]'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          active ? 'fill-white text-white' : 'text-[#15803D]'
                        }`}
                      />
                      <span>{num}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Tags */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#5F6D66]">
                Öne çıkan yönler (isteğe bağlı):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FEEDBACK_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleFeedbackTag(tag)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#ECFDF3] text-[#14532D] border-[#15803D]'
                          : 'bg-white text-[#4B5851] border-[#DCECE2] hover:border-[#15803D]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <FormField
              label="Eklemek istediğiniz bir yorum var mı?"
              htmlFor="satisfaction-comment"
            >
              <textarea
                id="satisfaction-comment"
                rows={3}
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
                placeholder="Deneyiminizle ilgili kısa bir not bırakabilirsiniz (isteğe bağlı)..."
                className={inputBaseClass}
              />
            </FormField>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Button
                variant="outline"
                fullWidth
                onClick={handleSkipSatisfaction}
              >
                Bu Adımı Atla
              </Button>
              <Button
                variant="primary"
                fullWidth
                onClick={handleSubmitSatisfaction}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Gönder ve AI Raporunu Gör
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 6: COMPLETED AI ANALYSIS REPORT */}
      {step === 'report' && completedReport && (
        <div className="space-y-5">
          <InterviewAnalysisReport
            result={completedReport}
            viewerRole="seeker"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => navigate('/is-arayan/mulakatlar')}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Mülakat Merkezine Dön
            </Button>
            <Button
              variant="primary"
              onClick={() => navigate('/is-arayan/basvurularim')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Başvurularım’ı Görüntüle
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
