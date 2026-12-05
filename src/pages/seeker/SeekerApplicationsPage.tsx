import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Eye,
  MapPin,
  Play,
  ThumbsUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus, SeekerApplication } from '../../types';
import { APPLICATION_STATUSES } from '../../data/demoData';
import { Card } from '../../components/ui/Card';
import { Badge, BadgeVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { DemoNotice } from '../../components/ui/DemoNotice';

function appStatusVariant(status: ApplicationStatus): BadgeVariant {
  switch (status) {
    case 'Başvuru Alındı':
      return 'neutral';
    case 'İnceleniyor':
      return 'violet';
    case 'Mülakat Bekleniyor':
      return 'pink';
    case 'Değerlendirildi':
      return 'warning';
    case 'Olumlu':
      return 'success';
    case 'Olumsuz':
      return 'danger';
  }
}

export const SeekerApplicationsPage: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const [selectedStatus, setSelectedStatus] = useState<
    'Tümü' | ApplicationStatus
  >('Tümü');
  const [detailApp, setDetailApp] = useState<SeekerApplication | null>(null);

  const filteredApplications = useMemo(() => {
    if (selectedStatus === 'Tümü') return state.applications;
    return state.applications.filter((a) => a.status === selectedStatus);
  }, [state.applications, selectedStatus]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { Tümü: state.applications.length };
    APPLICATION_STATUSES.forEach((st) => {
      counts[st] = state.applications.filter((a) => a.status === st).length;
    });
    return counts;
  }, [state.applications]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">Başvurularım</h1>
        <p className="text-sm text-[#85818D] mt-1">
          Yaptığınız tüm iş başvurularının güncel aşamasını ve varsa örnek
          mülakat değerlendirmelerini takip edin.
        </p>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(['Tümü', ...APPLICATION_STATUSES] as const).map((status) => {
          const active = selectedStatus === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                active
                  ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                  : 'bg-white text-[#292633] border-[#E7E2F0] hover:border-[#6C4AB6] hover:text-[#6C4AB6]'
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EEE8FA] text-[#6C4AB6]'
                }`}
              >
                {statusCounts[status] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Application List */}
      {filteredApplications.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="w-6 h-6" />}
          title="Bu durumda başvurunuz bulunmuyor"
          description="İş İlanları veya Eşleşmelerim sayfasından yeni pozisyonlara başvurabilirsiniz."
          action={
            <Button
              variant="primary"
              onClick={() => navigate('/is-arayan/ilanlar')}
            >
              İş İlanlarını İncele
            </Button>
          }
        />
      ) : (
        <div className="space-y-3.5">
          {filteredApplications.map((app) => {
            const linkedPending = state.pendingInterviews.find(
              (i) => i.id === app.pendingInterviewId && !i.completed
            );
            return (
              <Card key={app.id} padding="md" hoverable>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-[#292633]">
                        {app.jobTitle}
                      </h2>
                      <Badge variant={appStatusVariant(app.status)} dot>
                        {app.status}
                      </Badge>
                      {app.isDemoData && (
                        <Badge variant="neutral">Örnek Veri</Badge>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#6C4AB6]">
                      {app.companyName}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#85818D]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {app.city} ({app.workModel})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Başvuru Tarihi: {app.appliedAt}
                      </span>
                      {app.interviewResult && (
                        <span className="font-semibold text-[#1F6E43]">
                          Örnek Mülakat Skoru: {app.interviewResult.sampleScore}
                          /100
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {linkedPending && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          navigate(
                            `/is-arayan/mulakat-simulasyonu/${linkedPending.id}`
                          )
                        }
                        leftIcon={<Play className="w-3.5 h-3.5" />}
                      >
                        Mülakata Başla
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setDetailApp(app)}
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                    >
                      Başvuru Detayı
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Application Detail Modal */}
      <Modal
        isOpen={Boolean(detailApp)}
        onClose={() => setDetailApp(null)}
        title={detailApp?.jobTitle || 'Başvuru Detayı'}
        subtitle={detailApp?.companyName}
        maxWidth="lg"
        footer={
          <Button variant="primary" onClick={() => setDetailApp(null)}>
            Kapat
          </Button>
        }
      >
        {detailApp && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
              <div className="space-y-1 text-xs text-[#5B5766]">
                <p>
                  <strong className="text-[#292633]">Şirket:</strong>{' '}
                  {detailApp.companyName}
                </p>
                <p>
                  <strong className="text-[#292633]">Konum / Model:</strong>{' '}
                  {detailApp.city} • {detailApp.workModel}
                </p>
                <p>
                  <strong className="text-[#292633]">Başvuru Tarihi:</strong>{' '}
                  {detailApp.appliedAt}
                </p>
              </div>
              <Badge variant={appStatusVariant(detailApp.status)} dot>
                {detailApp.status}
              </Badge>
            </div>

            {detailApp.interviewResult ? (
              <div className="space-y-4">
                <DemoNotice
                  compact
                  title="Örnek Mülakat Değerlendirmesi"
                  message={detailApp.interviewResult.summaryNote}
                />

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#EEE8FA] border border-[#DFD5F5]">
                  <div>
                    <p className="text-xs font-semibold text-[#6C4AB6]">
                      {detailApp.interviewResult.interviewType}
                    </p>
                    <p className="text-xs text-[#5B5766] mt-0.5">
                      Tamamlanma Tarihi: {detailApp.interviewResult.completedAt}
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-[#6C4AB6] tabular-nums">
                    {detailApp.interviewResult.sampleScore}
                    <span className="text-xs">/100</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#EDF7F1] border border-[#CBEAD7] space-y-2">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#1F6E43]">
                      <ThumbsUp className="w-4 h-4" />
                      Güçlü Yönler
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#292633]">
                      {detailApp.interviewResult.strengths.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6E43] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FEF6E7] border border-[#F7DFB2] space-y-2">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#9A6310]">
                      <AlertTriangle className="w-4 h-4" />
                      Gelişime Açık Alanlar
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#292633]">
                      {detailApp.interviewResult.improvementAreas.map(
                        (item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9A6310] shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0] text-center space-y-2">
                <p className="text-sm font-semibold text-[#292633]">
                  Henüz tamamlanmış mülakat değerlendirmesi bulunmuyor.
                </p>
                <p className="text-xs text-[#85818D]">
                  Başvurunuza bağlı bekleyen bir mülakat simülasyonu varsa
                  Bekleyen Mülakatlar sekmesinden tamamlayabilirsiniz.
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
