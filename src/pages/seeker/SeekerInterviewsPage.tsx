import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  FilePenLine,
  Mic,
  Play,
  Video,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DemoNotice } from '../../components/ui/DemoNotice';
import { EmptyState } from '../../components/ui/EmptyState';

export const SeekerInterviewsPage: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  const pendingList = state.pendingInterviews.filter((i) => !i.completed);
  const completedList = state.pendingInterviews.filter((i) => i.completed);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">
          Bekleyen Mülakat Simülasyonları
        </h1>
        <p className="text-sm text-[#85818D] mt-1">
          Başvurduğunuz ve henüz tamamlamadığınız mülakat simülasyonlarına
          buradan başlayabilirsiniz.
        </p>
      </div>

      <DemoNotice
        title="Örnek Mülakat Simülasyonu Ortamı"
        message="Mülakata Başla butonu etkileşimli prototip mülakat arayüzünü açar. Gerçek sesli veya metin tabanlı yapay zeka entegrasyonu bu aşamanın kapsamı dışındadır."
      />

      {pendingList.length === 0 ? (
        <EmptyState
          icon={<Video className="w-6 h-6" />}
          title="Bekleyen mülakat simülasyonunuz bulunmuyor"
          description="İş İlanları ekranından bir ilana başvururken isteğe bağlı mülakat simülasyonu seçerek yeni bir simülasyon oluşturabilirsiniz."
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
            const isVoice = item.interviewType === 'Canlı konuşma simülasyonu';
            return (
              <Card
                key={item.id}
                padding="md"
                hoverable
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#6C4AB6]">
                        {item.companyName}
                      </p>
                      <h2 className="text-base font-bold text-[#292633] mt-0.5">
                        {item.jobTitle}
                      </h2>
                    </div>
                    <Badge variant="pink" dot>
                      {item.remainingTimeLabel}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="violet">
                      {isVoice ? (
                        <Mic className="w-3 h-3" />
                      ) : (
                        <FilePenLine className="w-3 h-3" />
                      )}
                      {item.interviewType}
                    </Badge>
                    <Badge variant="neutral">
                      {item.questions.length} Soru • ~{item.durationMinutes} dk
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#85818D] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#6C4AB6]" />
                      Son Katılım Tarihi: {item.deadline}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#9E3D63]" />
                      {item.remainingTimeLabel}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E7E2F0] flex items-center justify-between gap-2">
                  {item.isDemoData ? (
                    <span className="text-[11px] font-medium text-[#85818D]">
                      Örnek Simülasyon
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-[#6C4AB6]">
                      Başvurunuzla Oluşturuldu
                    </span>
                  )}
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      navigate(`/is-arayan/mulakat-simulasyonu/${item.id}`)
                    }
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

      {/* Completed simulations */}
      {completedList.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-sm font-bold text-[#292633]">
            Tamamlanan Simülasyonlar
          </h2>
          <div className="space-y-2.5">
            {completedList.map((item) => (
              <Card key={item.id} padding="sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EDF7F1] text-[#1F6E43] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#292633]">
                        {item.jobTitle}
                      </p>
                      <p className="text-xs text-[#85818D]">
                        {item.companyName} • {item.interviewType}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/is-arayan/basvurularim')}
                  >
                    Başvurularım’da Sonucu Gör
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
