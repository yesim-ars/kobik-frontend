import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Users } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { Logo } from '../../components/ui/Logo';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col">
      <header className="w-full border-b border-[#DCECE2] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Badge variant="violet" dot>
            Frontend Prototipi
          </Badge>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="max-w-2xl w-full space-y-6">
          <Card padding="lg" className="text-center space-y-6">
            <div className="flex justify-center">
              <Badge variant="pink">
                AI Destekli İşe Alım & Kariyer Karar Destek
              </Badge>
            </div>

            <div className="space-y-3 max-w-xl mx-auto">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#292633] tracking-tight leading-snug">
                {BRAND_CONFIG.name} ile doğru yetenek ve doğru fırsat tek platformda
              </h1>
              <p className="text-sm sm:text-base text-[#85818D] leading-relaxed">
                {BRAND_CONFIG.shortSlogan} KOBİ’lerin işe alım süreçlerini düzenli
                yönetmesi, adayların ise kendilerine en uygun pozisyonlara
                ulaşması için tasarlandı.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/auth?mode=login')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-48"
              >
                Giriş Yap
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/auth?mode=register')}
                className="w-full sm:w-48"
              >
                Hesap Oluştur
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Card padding="sm" className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-[#292633]">
                  KOBİ Odaklı Yönetim
                </h2>
                <p className="text-xs text-[#85818D] mt-0.5 leading-relaxed">
                  İlan, aday takibi ve eşleşme süreçleri tek panelde.
                </p>
              </div>
            </Card>

            <Card padding="sm" className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-[#292633]">
                  Kriter Bazlı Eşleşme
                </h2>
                <p className="text-xs text-[#85818D] mt-0.5 leading-relaxed">
                  Eğitim, deneyim ve yetkinlik uyumunu şeffaf inceleyin.
                </p>
              </div>
            </Card>

            <Card padding="sm" className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-[#292633]">
                  Mülakat Simülasyonu
                </h2>
                <p className="text-xs text-[#85818D] mt-0.5 leading-relaxed">
                  Canlı konuşma ve süreli yazılı mülakat önizlemeleri.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <footer className="py-4 px-4 text-center text-xs text-[#85818D]">
        {BRAND_CONFIG.prototypeNotice}
      </footer>
    </div>
  );
};
