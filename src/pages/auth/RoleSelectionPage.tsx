import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  UserRoundSearch,
  CheckCircle2,
  ArrowRight,
  LogOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/ui/Logo';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export const RoleSelectionPage: React.FC = () => {
  const { state, selectRole, logout } = useApp();
  const navigate = useNavigate();

  const handleChooseEmployer = () => {
    selectRole('employer');
    if (state.companyProfile.isCompleted) {
      navigate('/isveren/sirket-profilim');
    } else {
      navigate('/isveren/sirket-tamamla');
    }
  };

  const handleChooseSeeker = () => {
    selectRole('seeker');
    navigate('/is-arayan/profilim');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col">
      <header className="w-full border-b border-[#E7E2F0] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            {state.user && (
              <span className="hidden sm:inline text-xs font-medium text-[#85818D]">
                {state.user.fullName} ({state.user.email})
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              leftIcon={<LogOut className="w-3.5 h-3.5" />}
            >
              Çıkış Yap
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="max-w-4xl w-full space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <Badge variant="violet">Adım 1 / Rol Seçimi</Badge>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#292633]">
              Platformu nasıl kullanmak istersiniz?
            </h1>
            <p className="text-sm text-[#85818D]">
              Devam etmek için size uygun kullanıcı rolünü seçin. İstediğiniz
              zaman üst menüden rolünüzü değiştirebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Employer Card */}
            <Card
              padding="lg"
              hoverable
              className="flex flex-col justify-between space-y-6 border-2 hover:border-[#6C4AB6]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEE8FA] text-[#6C4AB6] flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                  </div>
                  {state.companyProfile.isCompleted ? (
                    <Badge variant="success" dot>
                      Şirket Profili Hazır
                    </Badge>
                  ) : (
                    <Badge variant="pink">Önce Şirket Kurulumu</Badge>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#292633]">İşverenim</h2>
                  <p className="text-xs text-[#85818D] mt-1">
                    KOBİ işe alım operasyonunuzu tek ekrandan yönetin.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#292633]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Şirketini ve iş ilanlarını yönet.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Adayları değerlendir.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Uygun yeteneklerle eşleş.</span>
                  </li>
                </ul>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleChooseEmployer}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                {state.companyProfile.isCompleted
                  ? 'İşveren Paneline Geç'
                  : 'İşveren Olarak Devam Et'}
              </Button>
            </Card>

            {/* Job Seeker Card */}
            <Card
              padding="lg"
              hoverable
              className="flex flex-col justify-between space-y-6 border-2 hover:border-[#6C4AB6]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEE8FA] text-[#6C4AB6] flex items-center justify-center">
                    <UserRoundSearch className="w-6 h-6" />
                  </div>
                  <Badge variant="violet">Kariyer Paneli</Badge>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#292633]">
                    İş Arayanım
                  </h2>
                  <p className="text-xs text-[#85818D] mt-1">
                    Profilinizi güçlendirin, size uygun KOBİ fırsatlarını keşfedin.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#292633]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Profilini ve CV’ni oluştur.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Sana uygun iş ilanlarını keşfet.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6C4AB6] shrink-0 mt-0.5" />
                    <span>Başvurularını ve mülakatlarını takip et.</span>
                  </li>
                </ul>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleChooseSeeker}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                İş Arayan Olarak Devam Et
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
