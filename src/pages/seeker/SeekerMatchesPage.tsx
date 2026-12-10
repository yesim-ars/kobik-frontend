import React, { useMemo } from 'react';
import { Building2, CheckCircle2, MapPin, Send, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ScoreBar } from '../../components/ui/ScoreBar';
import { DemoNotice } from '../../components/ui/DemoNotice';
import { EmptyState } from '../../components/ui/EmptyState';

export const SeekerMatchesPage: React.FC = () => {
  const { state, seekerMatches, applyToJob } = useApp();

  const appliedJobIds = useMemo(
    () => new Set(state.applications.map((a) => a.jobId)),
    [state.applications]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">Eşleşmelerim</h1>
        <p className="text-sm text-[#85818D] mt-1">
          Profiliniz ve CV bilgileriniz temel alınarak size önerilen KOBİ
          şirketlerini ve uyum oranlarını inceleyin.
        </p>
      </div>

      <DemoNotice
        title="Örnek Veri ile Kişiselleştirilmiş Öneriler"
        message="Aşağıdaki eşleşme puanları ve uyum yüzdeleri prototip kapsamında örnek verilerle hesaplanmaktadır. Gerçek yapay zeka (AI) analizi yapılmamaktadır."
      />

      {seekerMatches.length === 0 ? (
        <EmptyState
          icon={<Sparkles className="w-6 h-6" />}
          title="Henüz eşleşen aktif ilan bulunmuyor"
          description="Profilinizdeki teknik becerileri ve eğitim bilgilerini doldurdukça size uygun ilanlar burada listelenir."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {seekerMatches.map((item) => {
            const isApplied = appliedJobIds.has(item.jobId);
            return (
              <Card
                key={item.id}
                padding="md"
                hoverable
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#ECFDF3] border border-[#BBE9CE] text-[#15803D] flex items-center justify-center shrink-0 overflow-hidden">
                        {item.companyLogo ? (
                          <img
                            src={item.companyLogo}
                            alt={item.companyName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Building2 className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[#292633] truncate">
                          {item.jobTitle}
                        </h2>
                        <p className="text-xs font-semibold text-[#15803D] truncate">
                          {item.companyName}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#85818D] mt-1">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.city}
                          </span>
                          <span>• {item.workModel}</span>
                          <span>• {item.sector}</span>
                        </div>
                      </div>
                    </div>

                    <div className="px-3 py-2 rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] text-center shrink-0">
                      <div className="text-lg font-bold text-[#15803D] leading-none tabular-nums">
                        {item.match.overall}
                        <span className="text-xs">/100</span>
                      </div>
                      <div className="text-[10px] font-semibold text-[#5B5766] mt-1">
                        Örnek Uyum
                      </div>
                    </div>
                  </div>

                  {/* 4 Criteria Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
                    <ScoreBar
                      label="Eğitim Uyumu"
                      value={item.match.education}
                      compact
                    />
                    <ScoreBar
                      label="Deneyim Uyumu"
                      value={item.match.experience}
                      compact
                    />
                    <ScoreBar
                      label="Teknik Beceri Uyumu"
                      value={item.match.technicalSkills}
                      compact
                    />
                    <ScoreBar
                      label="Yetkinlik Uyumu"
                      value={item.match.competencies}
                      compact
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DCECE2] flex items-center justify-between gap-2">
                  <Badge variant="violet">Örnek Eşleşme</Badge>
                  {isApplied ? (
                    <Badge variant="success" dot>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Başvuruldu
                    </Badge>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => applyToJob(item.jobId)}
                      leftIcon={<Send className="w-3.5 h-3.5" />}
                    >
                      Doğrudan Başvur
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
