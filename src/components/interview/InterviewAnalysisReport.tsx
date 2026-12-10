import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Target,
  ThumbsUp,
} from 'lucide-react';
import { SampleInterviewResult } from '../../types';
import { Card } from '../ui/Card';
import { Badge, BadgeVariant } from '../ui/Badge';
import { ScoreBar } from '../ui/ScoreBar';
import { DemoNotice } from '../ui/DemoNotice';

interface InterviewAnalysisReportProps {
  result: SampleInterviewResult;
  viewerRole?: 'seeker' | 'employer';
  candidateName?: string;
  compact?: boolean;
}

function verdictBadgeVariant(
  verdict: 'Güçlü Uyum' | 'Kısmi Uyum' | 'Geliştirilebilir'
): BadgeVariant {
  switch (verdict) {
    case 'Güçlü Uyum':
      return 'success';
    case 'Kısmi Uyum':
      return 'warning';
    case 'Geliştirilebilir':
      return 'danger';
  }
}

export const InterviewAnalysisReport: React.FC<InterviewAnalysisReportProps> = ({
  result,
  viewerRole = 'seeker',
  candidateName,
  compact = false,
}) => {
  const answerHeading =
    viewerRole === 'employer'
      ? candidateName
        ? `Aday ne söyledi? (${candidateName})`
        : 'Aday ne söyledi?'
      : 'Sen ne söyledin?';

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Summary Header Card */}
      <Card variant="green" padding={compact ? 'md' : 'lg'} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" dot>
                {result.interviewType}
              </Badge>
              {result.photoVerified && (
                <Badge variant="accent">
                  <ShieldCheck className="w-3 h-3" />
                  Kimlik Fotoğrafı Doğrulandı
                </Badge>
              )}
              <span className="text-xs text-[#4B5851]">
                Tamamlanma: {result.completedAt}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-[#1F2924]">
              {result.positionTitle} — AI Mülakat Analiz Raporu
            </h2>

            {result.companyName && (
              <p className="text-xs font-semibold text-[#15803D]">
                {result.companyName}
                {viewerRole === 'employer' && candidateName
                  ? ` • Aday: ${candidateName}`
                  : ''}
              </p>
            )}
          </div>

          <div className="px-4 py-3 rounded-2xl bg-white border border-[#BBE9CE] text-center shrink-0 min-w-[128px]">
            <p className="text-[11px] font-semibold text-[#5F6D66]">
              Pozisyon Eşleşme
            </p>
            <div className="text-3xl font-bold text-[#15803D] leading-tight tabular-nums mt-0.5">
              {result.sampleScore}
              <span className="text-sm font-semibold text-[#5F6D66]">/100</span>
            </div>
          </div>
        </div>

        <ScoreBar
          label="Genel Pozisyon Uyumu"
          value={result.sampleScore}
          accent={result.sampleScore >= 75 ? 'success' : 'warning'}
        />

        <div className="p-3.5 rounded-xl bg-white border border-[#DCECE2] space-y-1">
          <p className="text-xs font-bold text-[#14532D] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Genel Değerlendirme
          </p>
          <p className="text-sm text-[#1F2924] leading-relaxed">
            {result.overallAssessment}
          </p>
        </div>
      </Card>

      {/* Strengths & Improvement Areas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-[#ECFDF3] border border-[#BBE9CE] space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
            <ThumbsUp className="w-4 h-4 shrink-0" />
            <span>Güçlü Yönler</span>
          </div>
          <ul className="space-y-2 text-xs text-[#1F2924] leading-relaxed">
            {result.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-[#FEF6E7] border border-[#F7DFB2] space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#925808]">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Geliştirilmesi Gereken Alanlar</span>
          </div>
          <ul className="space-y-2 text-xs text-[#1F2924] leading-relaxed">
            {result.improvementAreas.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C27D14] shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Question-by-Question Comparative Analysis */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#1F2924] inline-flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-[#15803D]" />
            Soru Bazlı Karşılaştırma
          </h3>
          <span className="text-xs text-[#5F6D66]">
            Toplam {result.questionAnalyses.length} soru analiz edildi
          </span>
        </div>

        {result.questionAnalyses.length === 0 ? (
          <Card padding="md" className="text-center text-xs text-[#5F6D66]">
            Bu mülakat için soru bazlı karşılaştırma kaydı bulunmuyor.
          </Card>
        ) : (
          <div className="space-y-3.5">
            {result.questionAnalyses.map((qa, index) => (
              <Card key={qa.questionId} padding="md" className="space-y-3.5">
                {/* Question Title & Score */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCECE2] pb-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#15803D]">
                      Soru {index + 1}
                    </span>
                    <h4 className="text-sm font-bold text-[#1F2924] leading-snug">
                      {qa.question}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={verdictBadgeVariant(qa.verdict)} dot>
                      {qa.verdict}
                    </Badge>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F4F7F5] border border-[#DCECE2] text-xs font-bold text-[#1F2924] tabular-nums">
                      {qa.score}/100
                    </span>
                  </div>
                </div>

                {/* Biz ne aradık? vs Sen ne söyledin? */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#14532D]">
                      <Target className="w-3.5 h-3.5 shrink-0" />
                      <span>Biz ne aradık?</span>
                    </div>
                    <p className="text-xs text-[#1F2924] leading-relaxed">
                      {qa.expectedCriteria}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                      <MessageSquareQuote className="w-3.5 h-3.5 shrink-0" />
                      <span>{answerHeading}</span>
                    </div>
                    <p className="text-xs text-[#1F2924] leading-relaxed">
                      {qa.candidateAnswer}
                    </p>
                  </div>
                </div>

                {/* Evaluation Rationale */}
                <div className="px-3.5 py-2.5 rounded-xl bg-[#F4F7F5] border border-[#DCECE2] text-xs leading-relaxed text-[#37433D]">
                  <span className="font-bold text-[#1F2924]">
                    Değerlendirme ve Gerekçe:{' '}
                  </span>
                  {qa.rationale}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Optional Candidate Feedback Snapshot (if submitted) */}
      {result.feedback && !result.feedback.skipped && (
        <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#DCECE2] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#1F2924]">
            Aday Deneyim Puanı: <strong>{result.feedback.rating} / 5</strong>
          </span>
          {result.feedback.comment && (
            <span className="text-[#5F6D66] truncate max-w-md">
              “{result.feedback.comment}”
            </span>
          )}
        </div>
      )}

      <DemoNotice
        compact
        title="Tarafsız Değerlendirme Notu"
        message={result.summaryNote}
      />
    </div>
  );
};
