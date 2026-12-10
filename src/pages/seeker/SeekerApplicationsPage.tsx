import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  ClipboardList,
  Eye,
  MapPin,
  Play,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus, SeekerApplication } from '../../types';
import { APPLICATION_STATUSES } from '../../data/demoData';
import { Card } from '../../components/ui/Card';
import { Badge, BadgeVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { InterviewAnalysisReport } from '../../components/interview/InterviewAnalysisReport';

function appStatusVariant(status: ApplicationStatus): BadgeVariant {
  switch (status) {
    case 'Başvuru Alındı':
      return 'neutral';
    case 'İnceleniyor':
      return 'pink';
    case 'Mülakat Bekleniyor':
      return 'violet';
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
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-[#292633] border-[#DCECE2] hover:border-[#15803D] hover:text-[#15803D]'
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  active
                    ? 'bg-white text-[#15803D]'
                    : 'bg-[#ECFDF3] text-[#15803D]'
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
                    <p className="text-xs font-semibold text-[#15803D]">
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
        maxWidth="2xl"
        footer={
          <Button variant="primary" onClick={() => setDetailApp(null)}>
            Kapat
          </Button>
        }
      >
        {detailApp && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
              <div className="space-y-1 text-xs text-[#4B5851]">
                <p>
                  <strong className="text-[#1F2924]">Şirket:</strong>{' '}
                  {detailApp.companyName}
                </p>
                <p>
                  <strong className="text-[#1F2924]">Konum / Model:</strong>{' '}
                  {detailApp.city} • {detailApp.workModel}
                </p>
                <p>
                  <strong className="text-[#1F2924]">Başvuru Tarihi:</strong>{' '}
                  {detailApp.appliedAt}
                </p>
              </div>
              <Badge variant={appStatusVariant(detailApp.status)} dot>
                {detailApp.status}
              </Badge>
            </div>

            {detailApp.interviewResult ? (
              <InterviewAnalysisReport
                result={detailApp.interviewResult}
                viewerRole="seeker"
                compact
              />
            ) : (
              <div className="p-5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2] text-center space-y-2">
                <p className="text-sm font-semibold text-[#1F2924]">
                  Henüz tamamlanmış mülakat değerlendirmesi bulunmuyor.
                </p>
                <p className="text-xs text-[#5F6D66]">
                  Başvurunuza bağlı bekleyen bir mülakat varsa Mülakatlar
                  sekmesinden tamamlayarak AI analiz raporunuzu
                  görüntüleyebilirsiniz.
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
