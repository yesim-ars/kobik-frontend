import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  AudioLines,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Mic,
  Play,
  Sparkles,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PendingInterview, SampleInterviewResult } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { InterviewAnalysisReport } from '../../components/interview/InterviewAnalysisReport';

export const SeekerInterviewsPage: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const [activeReport, setActiveReport] = useState<SampleInterviewResult | null>(
    null
  );

  const pendingList = state.pendingInterviews.filter((i) => !i.completed);
  const completedList = state.pendingInterviews.filter((i) => i.completed);
  const activeHrInterviews = pendingList.filter(
    (i) => i.moduleType === 'hr_live_interview'
  );

  const openInterview = (item: PendingInterview) => {
    navigate(`/is-arayan/mulakat-simulasyonu/${item.id}`);
  };

  return (
    <div className="space-y-7">
      {/* Page Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#1F2924]">Mülakat Merkezi</h1>
        <p className="text-sm text-[#5F6D66]">
          İhtiyacınıza uygun mülakat veya ses dönüştürme bölümünü seçin; canlı
          mülakatlarda adım adım pozisyon, KVKK/açık rıza ve kimlik fotoğrafı
          doğrulamasıyla ilerleyin.
        </p>
      </div>

      {/* 4 Core Interview Modules */}
      <section aria-label="Mülakat modülleri" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#1F2924] uppercase tracking-wide">
            Mülakat Modülleri (4 Bölüm)
          </h2>
          <span className="text-xs text-[#5F6D66]">
            Seçtiğiniz türe göre özel akış başlatılır
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. Sesten transkripte */}
          <Card
            padding="md"
            hoverable
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-2xl bg-[#ECFDF3] text-[#15803D] border border-[#BBE9CE] flex items-center justify-center shrink-0">
                  <AudioLines className="w-5 h-5" />
                </div>
                <Badge variant="neutral">Ses → Metin</Badge>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#1F2924]">
                  1. Sesten transkripte
                </h3>
                <p className="text-xs text-[#5F6D66] leading-relaxed">
                  Mikrofonla aldığınız ses kaydını veya yüklediğiniz ses
                  dosyasını hızlıca düzenlenebilir metne dönüştürün.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#5F6D66]">
                Kayıt veya dosya yükleme destekli
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/is-arayan/sesten-transkripte')}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Aracı Aç
              </Button>
            </div>
          </Card>

          {/* 2. Sözlü mülakat */}
          <Card
            padding="md"
            hoverable
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-2xl bg-[#ECFDF3] text-[#15803D] border border-[#BBE9CE] flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <Badge variant="primary">Yalnızca Sesli</Badge>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#1F2924]">
                  2. Sözlü mülakat
                </h3>
                <p className="text-xs text-[#5F6D66] leading-relaxed">
                  Adayın yalnızca sesli olarak katıldığı yapılandırılmış
                  mülakat. Pozisyon seçimi, KVKK onayı ve kimlik doğrulaması
                  sonrasında başlar; bitişte AI analiz raporu sunulur.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#5F6D66]">
                ~15 dk • AI analiz raporu dahil
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  navigate('/is-arayan/mulakat-baslat/voice_interview')
                }
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Sözlü Mülakata Başla
              </Button>
            </div>
          </Card>

          {/* 3. Görüntülü AI mülakatı */}
          <Card
            padding="md"
            hoverable
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-2xl bg-[#ECFDF3] text-[#15803D] border border-[#BBE9CE] flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <Badge variant="primary" dot>
                  Görüntülü + Sesli AI
                </Badge>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#1F2924]">
                  3. Görüntülü AI mülakatı
                </h3>
                <p className="text-xs text-[#5F6D66] leading-relaxed">
                  Yapay zekâ mülakatçısı ile kamera ve mikrofon açık şekilde
                  gerçekleştirilen canlı değerlendirme. Bitiminde soru bazlı
                  karşılaştırmalı AI raporu üretilir.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#5F6D66]">
                ~20 dk • Kamera + Mikrofon
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  navigate('/is-arayan/mulakat-baslat/video_ai_interview')
                }
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Görüntülü AI Başlat
              </Button>
            </div>
          </Card>

          {/* 4. İK ile canlı mülakat */}
          <Card
            padding="md"
            hoverable
            variant={activeHrInterviews.length > 0 ? 'green' : 'default'}
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-2xl bg-white text-[#15803D] border border-[#BBE9CE] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                {activeHrInterviews.length > 0 ? (
                  <Badge variant="success" dot>
                    {activeHrInterviews.length} Aktif İK Daveti
                  </Badge>
                ) : (
                  <Badge variant="accent">İşveren Talebine Bağlı</Badge>
                )}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#1F2924]">
                  4. İK ile canlı mülakat
                </h3>
                <p className="text-xs text-[#4B5851] leading-relaxed">
                  İşveren modülünden talep edildiğinde şirket İK temsilcisiyle
                  canlı görüşme yaparsınız. Pozisyon ve iş tanımı işveren
                  kaydından otomatik olarak doldurulur.
                </p>
              </div>
              {activeHrInterviews.length > 0 && (
                <div className="p-2.5 rounded-xl bg-white border border-[#BBE9CE] text-xs space-y-0.5">
                  <p className="font-bold text-[#14532D]">
                    Hazır Davet: {activeHrInterviews[0].jobTitle}
                  </p>
                  <p className="text-[#5F6D66]">
                    {activeHrInterviews[0].companyName}
                    {activeHrInterviews[0].hrRepresentative
                      ? ` • ${activeHrInterviews[0].hrRepresentative}`
                      : ''}
                  </p>
                </div>
              )}
            </div>
            <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
              {activeHrInterviews.length > 0 ? (
                <>
                  <span className="text-[11px] font-semibold text-[#14532D]">
                    Pozisyon otomatik hazır
                  </span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => openInterview(activeHrInterviews[0])}
                    leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                  >
                    İK Görüşmesine Katıl
                  </Button>
                </>
              ) : (
                <span className="text-xs text-[#5F6D66]">
                  İşveren panelinden canlı İK mülakatı talep edildiğinde burada
                  aktifleşir.
                </span>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Active / Pending Interviews */}
      <section aria-label="Bekleyen mülakat davetleri" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#1F2924] uppercase tracking-wide">
            Bekleyen Mülakatlarınız ({pendingList.length})
          </h2>
        </div>

        {pendingList.length === 0 ? (
          <EmptyState
            icon={<Sparkles className="w-6 h-6" />}
            title="Bekleyen mülakat davetiniz bulunmuyor"
            description="Yukarıdaki dört bölümden doğrudan yeni bir mülakat başlatabilir veya İş İlanları ekranından yeni pozisyonlara başvurabilirsiniz."
            action={
              <Button
                variant="primary"
                onClick={() => navigate('/is-arayan/ilanlar')}
              >
                İş İlanlarına Git
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingList.map((item) => {
              const isHr = item.moduleType === 'hr_live_interview';
              const isVoice = item.moduleType === 'voice_interview';
              return (
                <Card
                  key={item.id}
                  padding="md"
                  hoverable
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#15803D] truncate">
                          {item.companyName}
                        </p>
                        <h3 className="text-base font-bold text-[#1F2924] mt-0.5">
                          {item.jobTitle}
                        </h3>
                      </div>
                      <Badge variant="accent" dot>
                        {item.remainingTimeLabel}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="primary">
                        {isHr ? (
                          <Users className="w-3 h-3" />
                        ) : isVoice ? (
                          <Mic className="w-3 h-3" />
                        ) : (
                          <Video className="w-3 h-3" />
                        )}
                        {item.interviewType}
                      </Badge>
                      {item.requestedByEmployer && (
                        <Badge variant="success">İşveren Talebi</Badge>
                      )}
                      <Badge variant="neutral">
                        {item.questions.length} Soru • ~{item.durationMinutes} dk
                      </Badge>
                    </div>

                    {item.hrRepresentative && (
                      <p className="text-xs text-[#4B5851]">
                        <strong>İK Temsilcisi:</strong> {item.hrRepresentative}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5F6D66] pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#15803D]" />
                        Son Katılım: {item.deadline}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                        {item.remainingTimeLabel}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#5F6D66]">
                      {item.requestedByEmployer
                        ? 'Pozisyon otomatik doldurulur'
                        : 'Ön onay + fotoğraf adımı dahil'}
                    </span>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => openInterview(item)}
                      leftIcon={<Play className="w-3.5 h-3.5" />}
                    >
                      Mülakata Başla
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed Interviews & AI Reports */}
      {completedList.length > 0 && (
        <section
          aria-label="Tamamlanan mülakatlar ve raporlar"
          className="space-y-3"
        >
          <h2 className="text-sm font-bold text-[#1F2924] uppercase tracking-wide">
            Tamamlanan Mülakatlar ve AI Raporları ({completedList.length})
          </h2>
          <div className="space-y-2.5">
            {completedList.map((item) => (
              <Card key={item.id} padding="sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] text-[#15803D] border border-[#BBE9CE] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1F2924] truncate">
                        {item.jobTitle}
                      </p>
                      <p className="text-xs text-[#5F6D66] truncate">
                        {item.companyName} • {item.interviewType}
                        {item.result
                          ? ` • Eşleşme: ${item.result.sampleScore}/100`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.result && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setActiveReport(item.result || null)}
                        leftIcon={<Eye className="w-3.5 h-3.5" />}
                      >
                        AI Analiz Raporu
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/is-arayan/basvurularim')}
                    >
                      Başvurularım
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Report Modal */}
      <Modal
        isOpen={Boolean(activeReport)}
        onClose={() => setActiveReport(null)}
        title="Mülakat Sonrası AI Analiz Raporu"
        subtitle={activeReport?.positionTitle}
        maxWidth="2xl"
        footer={
          <Button variant="primary" onClick={() => setActiveReport(null)}>
            Kapat
          </Button>
        }
      >
        {activeReport && (
          <InterviewAnalysisReport
            result={activeReport}
            viewerRole="seeker"
            compact
          />
        )}
      </Modal>
    </div>
  );
};
