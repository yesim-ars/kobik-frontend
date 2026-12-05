import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePenLine,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DemoNotice } from '../../components/ui/DemoNotice';
import { EmptyState } from '../../components/ui/EmptyState';

export const InterviewSimulationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, completeInterviewSimulation } = useApp();

  const interview = state.pendingInterviews.find((i) => i.id === id);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() =>
    interview ? interview.questions.map(() => '') : []
  );
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    (interview?.durationMinutes || 15) * 60
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isVoiceMode =
    interview?.interviewType === 'Canlı konuşma simülasyonu';

  useEffect(() => {
    if (!interview || isSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [interview, isSubmitted]);

  if (!interview) {
    return (
      <EmptyState
        icon={<Sparkles className="w-6 h-6" />}
        title="Mülakat simülasyonu bulunamadı"
        description="Seçtiğiniz simülasyon mevcut değil veya kaldırılmış olabilir."
        action={
          <Button
            variant="primary"
            onClick={() => navigate('/is-arayan/mulakatlar')}
          >
            Bekleyen Mülakatlara Dön
          </Button>
        }
      />
    );
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`;

  const currentQuestion = interview.questions[currentIdx];
  const currentAnswer = answers[currentIdx] || '';

  const updateCurrentAnswer = (text: string) => {
    setAnswers((prev) => prev.map((a, idx) => (idx === currentIdx ? text : a)));
  };

  const toggleSimulatedMic = () => {
    if (isRecording) {
      setIsRecording(false);
      if (!currentAnswer.trim()) {
        updateCurrentAnswer(
          'Örnek konuşma dökümü (prototip): Bu pozisyondaki sorumluluklara paralel olarak son projemde kullanıcı arayüzü tutarlılığını artırdım ve ekiple haftalık planlama ritmi oluşturarak teslim süresini hızlandırdım.'
        );
      }
    } else {
      setIsRecording(true);
    }
  };

  const handleFinish = () => {
    setIsRecording(false);
    completeInterviewSimulation(interview.id, answers);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <Card padding="lg" className="text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#EDF7F1] text-[#1F6E43] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <Badge variant="success">Simülasyon Tamamlandı</Badge>
            <h1 className="text-2xl font-bold text-[#292633]">
              Mülakat Yanıtlarınız Kaydedildi
            </h1>
            <p className="text-sm text-[#85818D]">
              <strong>{interview.companyName}</strong> — {interview.jobTitle}{' '}
              için <strong>{interview.interviewType}</strong> aşamasını
              tamamladınız.
            </p>
          </div>

          <DemoNotice
            compact
            title="Örnek Değerlendirme Hazırlandı"
            message="Prototip kapsamında güçlü yönleriniz ve gelişime açık alanlarınız örnek veri olarak Başvurularım ekranına eklendi."
          />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              variant="primary"
              onClick={() => navigate('/is-arayan/basvurularim')}
            >
              Başvurularım’da Sonucu İncele
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/is-arayan/mulakatlar')}
            >
              Bekleyen Mülakatlara Dön
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/is-arayan/mulakatlar')}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Bekleyen Mülakatlara Dön
        </Button>

        <div className="flex items-center gap-2.5">
          <Badge variant="violet">
            {isVoiceMode ? (
              <Mic className="w-3.5 h-3.5" />
            ) : (
              <FilePenLine className="w-3.5 h-3.5" />
            )}
            {interview.interviewType}
          </Badge>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E7E2F0] text-sm font-bold text-[#292633] tabular-nums">
            <Clock className="w-4 h-4 text-[#6C4AB6]" />
            {formattedTime}
          </span>
        </div>
      </div>

      <DemoNotice
        compact
        title="Etkileşimli Arayüz Prototipi"
        message={
          isVoiceMode
            ? 'Gerçek sesli AI entegrasyonu bu aşamada aktif değildir. Mikrofon butonu ile konuşma kaydı deneyimini simüle edebilir veya metin alanına yanıt notu ekleyebilirsiniz.'
            : 'Süreli yazılı mülakat prototipidir. Yanıtlarınız gerçek bir AI modeline gönderilmez; tamamlandığında örnek geri bildirim üretilir.'
        }
      />

      {/* Interview Header */}
      <Card variant="lavender" padding="md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#6C4AB6]">
              {interview.companyName}
            </p>
            <h1 className="text-lg font-bold text-[#292633]">
              {interview.jobTitle}
            </h1>
          </div>
          <div className="flex items-center gap-1.5">
            {interview.questions.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsRecording(false);
                  setCurrentIdx(idx);
                }}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  idx === currentIdx
                    ? 'bg-[#6C4AB6] text-white'
                    : answers[idx]?.trim()
                    ? 'bg-white text-[#1F6E43] border border-[#CBEAD7]'
                    : 'bg-white text-[#85818D] border border-[#DFD5F5]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Main Question & Mode Area */}
      <Card padding="lg" className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="pink">
              Soru {currentIdx + 1} / {interview.questions.length}
            </Badge>
            <span className="text-xs text-[#85818D]">
              {answers[currentIdx]?.trim() ? 'Yanıt girildi' : 'Yanıt bekleniyor'}
            </span>
          </div>
          <h2 className="text-lg font-bold text-[#292633] leading-snug">
            {currentQuestion}
          </h2>
        </div>

        {isVoiceMode ? (
          <div className="space-y-4">
            {/* Simulated Voice Interface */}
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#E7E2F0] flex flex-col items-center text-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
                  isRecording
                    ? 'bg-[#6C4AB6] text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6]'
                }`}
              >
                {isRecording ? (
                  <Volume2 className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </div>

              <div className="space-y-1">
                <p className="text-sm font-bold text-[#292633]">
                  {isRecording
                    ? 'Simülasyon Kaydı Aktif — Konuşmanız dinleniyor...'
                    : 'Konuşma yanıtınızı başlatmak için mikrofona basın'}
                </p>
                <p className="text-xs text-[#85818D]">
                  Durdurduğunuzda örnek konuşma dökümü otomatik olarak aşağıya
                  eklenir.
                </p>
              </div>

              {/* Flat simulated sound level bars (no gradients) */}
              <div
                className="flex items-end justify-center gap-1.5 h-8"
                aria-hidden="true"
              >
                {[12, 22, 30, 18, 28, 24, 14, 26, 16].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-200 ${
                      isRecording ? 'bg-[#6C4AB6]' : 'bg-[#DFD5F5]'
                    }`}
                    style={{ height: isRecording ? `${h}px` : '8px' }}
                  />
                ))}
              </div>

              <Button
                variant={isRecording ? 'danger' : 'primary'}
                onClick={toggleSimulatedMic}
                leftIcon={
                  isRecording ? (
                    <MicOff className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )
                }
              >
                {isRecording
                  ? 'Kaydı Durdur ve Dökümü Oluştur'
                  : 'Konuşma Kaydını Başlat (Simülasyon)'}
              </Button>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="voice-transcript"
                className="block text-xs font-bold text-[#292633]"
              >
                Simüle Edilen Konuşma Dökümü / Yanıt Notunuz
              </label>
              <textarea
                id="voice-transcript"
                rows={4}
                value={currentAnswer}
                onChange={(e) => updateCurrentAnswer(e.target.value)}
                placeholder="Mikrofon simülasyonunu kullanabilir veya yanıt notunuzu doğrudan buraya yazabilirsiniz..."
                className="w-full rounded-xl border border-[#E7E2F0] bg-white px-4 py-3 text-sm text-[#292633] placeholder:text-[#85818D]"
              />
            </div>
          </div>
        ) : (
          /* Timed Written Interview Interface */
          <div className="space-y-2">
            <label
              htmlFor="written-answer"
              className="block text-xs font-bold text-[#292633]"
            >
              Yazılı Mülakat Yanıtınız
            </label>
            <textarea
              id="written-answer"
              rows={7}
              value={currentAnswer}
              onChange={(e) => updateCurrentAnswer(e.target.value)}
              placeholder="Yanıtınızı açık, yapılandırılmış ve somut örneklerle yazın..."
              className="w-full rounded-xl border border-[#E7E2F0] bg-[#FFFDF8] px-4 py-3 text-sm text-[#292633] placeholder:text-[#85818D] leading-relaxed"
            />
            <div className="flex items-center justify-between text-xs text-[#85818D]">
              <span>
                Kelime sayısı:{' '}
                {currentAnswer.trim()
                  ? currentAnswer.trim().split(/\s+/).length
                  : 0}
              </span>
              <span>{currentAnswer.length} karakter</span>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="pt-4 border-t border-[#E7E2F0] flex flex-wrap items-center justify-between gap-3">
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

          {currentIdx < interview.questions.length - 1 ? (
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
              onClick={handleFinish}
              leftIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              Mülakatı Tamamla ve Gönder
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
