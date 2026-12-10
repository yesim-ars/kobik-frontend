import React from 'react';
import { Building2, Globe, MapPin, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CompanyProfileForm } from './CompanyProfileForm';

export const CompanyProfilePage: React.FC = () => {
  const { state, saveCompanyProfile } = useApp();
  const { companyProfile } = state;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#292633]">Şirket Profilim</h1>
        <p className="text-sm text-[#85818D] mt-1">
          Adayların gördüğü şirket bilgilerinizi inceleyin ve dilediğiniz zaman
          güncelleyin.
        </p>
      </div>

      {/* Live Preview Header Card */}
      <Card padding="md" variant="lavender">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white border border-[#BBE9CE] flex items-center justify-center overflow-hidden shrink-0">
            {companyProfile.logoDataUrl ? (
              <img
                src={companyProfile.logoDataUrl}
                alt={companyProfile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Building2 className="w-7 h-7 text-[#15803D]" />
            )}
          </div>
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-[#292633]">
                {companyProfile.name}
              </h2>
              <Badge variant="success" dot>
                Profil Tamamlandı
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5B5766]">
              <span>{companyProfile.sector}</span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#15803D]" />
                {companyProfile.size}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                {companyProfile.city}
              </span>
              {companyProfile.website && (
                <span className="inline-flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-[#15803D]" />
                  {companyProfile.website}
                </span>
              )}
            </div>
            {companyProfile.activityAreas.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {companyProfile.activityAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2 py-0.5 rounded-md bg-white text-[#15803D] border border-[#BBE9CE] text-[11px] font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Edit Form */}
      <Card padding="lg">
        <h3 className="text-base font-bold text-[#292633] mb-4">
          Şirket Bilgilerini Düzenle
        </h3>
        <CompanyProfileForm
          key={companyProfile.name + companyProfile.city}
          initialValues={companyProfile}
          submitLabel="Değişiklikleri Kaydet"
          onSubmit={saveCompanyProfile}
        />
      </Card>
    </div>
  );
};
