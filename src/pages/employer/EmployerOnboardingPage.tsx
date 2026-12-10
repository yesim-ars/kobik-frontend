import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/ui/Logo';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { CompanyProfileForm } from './CompanyProfileForm';

export const EmployerOnboardingPage: React.FC = () => {
  const { state, saveCompanyProfile } = useApp();
  const navigate = useNavigate();

  const handleSaveAndContinue = (
    values: Parameters<typeof saveCompanyProfile>[0]
  ) => {
    saveCompanyProfile(values);
    navigate('/isveren/sirket-profilim', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col">
      <header className="w-full border-b border-[#DCECE2] bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/rol-secimi')}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Rol Seçimine Dön
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="pink">İşveren Kurulumu</Badge>
            <Badge variant="violet" dot>
              Zorunlu Adım
            </Badge>
          </div>
          <h1 className="text-2xl font-bold text-[#292633]">
            Şirket Bilgilerinizi Tamamlayın
          </h1>
          <p className="text-sm text-[#85818D]">
            İşveren paneline, ilan oluşturma, eşleşmeler ve aday yönetimi
            ekranlarına erişebilmek için önce şirket bilgilerinizi kaydetmeniz
            gerekmektedir.
          </p>
        </div>

        {/* Locked panel indicator */}
        <div className="rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-[#292633]">
            <ShieldAlert className="w-4 h-4 text-[#15803D] shrink-0" />
            <span>
              <strong>Erişim Kuralı:</strong> Aşağıdaki panel sekmeleri şirket
              bilgileri tamamlandıktan sonra açılacaktır.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {['İş İlanlarım', 'Eşleşmelerim', 'Adaylarım'].map((tab) => (
              <span
                key={tab}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#DCECE2] text-[11px] font-semibold text-[#85818D]"
              >
                <Lock className="w-3 h-3" />
                {tab}
              </span>
            ))}
          </div>
        </div>

        <Card padding="lg">
          <CompanyProfileForm
            initialValues={state.companyProfile}
            submitLabel="Kaydet ve Devam Et"
            showDemoFill
            onSubmit={handleSaveAndContinue}
          />
        </Card>
      </main>
    </div>
  );
};
