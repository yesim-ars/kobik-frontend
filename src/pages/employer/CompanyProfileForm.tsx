import React, { useState } from 'react';
import { Building2, ImagePlus, Trash2, Sparkles } from 'lucide-react';
import { CompanyProfile } from '../../types';
import { CITIES, COMPANY_SIZES, SECTORS } from '../../data/demoData';
import { Button } from '../../components/ui/Button';
import { TagInput } from '../../components/ui/TagInput';
import {
  FormField,
  inputBaseClass,
  inputErrorClass,
} from '../../components/ui/FormField';

interface CompanyProfileFormProps {
  initialValues: CompanyProfile;
  submitLabel: string;
  showDemoFill?: boolean;
  onSubmit: (values: Omit<CompanyProfile, 'isCompleted'>) => void;
}

const ACTIVITY_SUGGESTIONS = [
  'B2B Yazılım',
  'Bulut Çözümleri',
  'Üretim Otomasyonu',
  'E-Ticaret Altyapısı',
  'Veri Analitiği',
  'Tedarik Zinciri',
  'Kurumsal Danışmanlık',
  'Dijital Dönüşüm',
];

export const CompanyProfileForm: React.FC<CompanyProfileFormProps> = ({
  initialValues,
  submitLabel,
  showDemoFill = false,
  onSubmit,
}) => {
  const [name, setName] = useState(initialValues.name);
  const [logoDataUrl, setLogoDataUrl] = useState<string | undefined>(
    initialValues.logoDataUrl
  );
  const [sector, setSector] = useState(initialValues.sector);
  const [size, setSize] = useState(initialValues.size);
  const [city, setCity] = useState(initialValues.city);
  const [website, setWebsite] = useState(initialValues.website || '');
  const [description, setDescription] = useState(initialValues.description);
  const [activityAreas, setActivityAreas] = useState<string[]>(
    initialValues.activityAreas
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        logo: 'Lütfen PNG, JPG veya SVG formatında bir görsel seçin.',
      }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        logo: 'Logo dosyası 2 MB boyutundan küçük olmalıdır.',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogoDataUrl(String(reader.result));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.logo;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const fillDemoCompany = () => {
    setErrors({});
    setName('Anadolu Bulut Sistemleri A.Ş.');
    setSector('Bilişim ve Yazılım');
    setSize('11–50 Çalışan (Küçük KOBİ)');
    setCity('İstanbul');
    setWebsite('https://anadolubulut-ornek.com');
    setDescription(
      'KOBİ’lerin operasyonel süreçlerini dijitalleştiren bulut tabanlı ERP, stok takibi ve veri analitiği çözümleri geliştiriyoruz.'
    );
    setActivityAreas(['B2B Yazılım', 'Bulut Çözümleri', 'Veri Analitiği']);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Şirket adı zorunludur (en az 2 karakter).';
    }
    if (!sector) {
      nextErrors.sector = 'Lütfen şirket sektörünü seçin.';
    }
    if (!size) {
      nextErrors.size = 'Lütfen şirket büyüklüğünü seçin.';
    }
    if (!city) {
      nextErrors.city = 'Lütfen şehir / konum seçin.';
    }
    if (website.trim()) {
      const normalized = website.trim();
      const validUrl =
        /^https?:\/\/.+\..+/.test(normalized) || /^www\..+\..+/.test(normalized);
      if (!validUrl) {
        nextErrors.website =
          'Geçerli bir web sitesi adresi girin (örn. https://sirketiniz.com).';
      }
    }
    if (description.trim().length < 20) {
      nextErrors.description =
        'Lütfen şirket açıklamasını en az 20 karakter olacak şekilde yazın.';
    }
    if (activityAreas.length === 0) {
      nextErrors.activityAreas = 'En az bir faaliyet alanı eklemelisiniz.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    window.setTimeout(() => {
      onSubmit({
        name: name.trim(),
        logoDataUrl,
        sector,
        size,
        city,
        website: website.trim() || undefined,
        description: description.trim(),
        activityAreas,
      });
      setSaving(false);
    }, 260);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {showDemoFill && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-[#EEE8FA] border border-[#DFD5F5]">
          <p className="text-xs text-[#292633]">
            Hızlı test için örnek bir KOBİ profilini otomatik doldurabilirsiniz.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fillDemoCompany}
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#6C4AB6]" />}
          >
            Örnek Şirket Doldur
          </Button>
        </div>
      )}

      {/* Logo Upload */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-[#FFFDF8] border border-[#E7E2F0]">
        <div className="w-16 h-16 rounded-2xl bg-[#EEE8FA] border border-[#DFD5F5] flex items-center justify-center overflow-hidden shrink-0">
          {logoDataUrl ? (
            <img
              src={logoDataUrl}
              alt="Şirket logosu"
              className="w-full h-full object-cover"
            />
          ) : (
            <Building2 className="w-7 h-7 text-[#6C4AB6]" />
          )}
        </div>
        <div className="flex-1 space-y-1.5">
          <p className="text-sm font-semibold text-[#292633]">
            Şirket Logosu{' '}
            <span className="text-xs font-normal text-[#85818D]">
              (İsteğe bağlı)
            </span>
          </p>
          <p className="text-xs text-[#85818D]">
            PNG, JPG veya SVG formatında, en fazla 2 MB boyutunda logo yükleyebilirsiniz.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEE8FA] text-[#6C4AB6] hover:bg-[#E2D8F6] text-xs font-semibold cursor-pointer transition-colors">
              <ImagePlus className="w-3.5 h-3.5" />
              {logoDataUrl ? 'Logoyu Değiştir' : 'Logo Yükle'}
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
            {logoDataUrl && (
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => setLogoDataUrl(undefined)}
                leftIcon={<Trash2 className="w-3.5 h-3.5" />}
              >
                Kaldır
              </Button>
            )}
          </div>
          {errors.logo && (
            <p className="text-xs text-[#B5384B] font-medium">{errors.logo}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Şirket Adı"
          htmlFor="company-name"
          required
          error={errors.name}
        >
          <input
            id="company-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn. Anadolu Bulut Sistemleri A.Ş."
            className={errors.name ? inputErrorClass : inputBaseClass}
          />
        </FormField>

        <FormField
          label="Sektör"
          htmlFor="company-sector"
          required
          error={errors.sector}
        >
          <select
            id="company-sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className={errors.sector ? inputErrorClass : inputBaseClass}
          >
            <option value="">Sektör seçin...</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Şirket Büyüklüğü"
          htmlFor="company-size"
          required
          error={errors.size}
        >
          <select
            id="company-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className={errors.size ? inputErrorClass : inputBaseClass}
          >
            <option value="">Çalışan aralığı seçin...</option>
            {COMPANY_SIZES.map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Şehir / Konum"
          htmlFor="company-city"
          required
          error={errors.city}
        >
          <select
            id="company-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={errors.city ? inputErrorClass : inputBaseClass}
          >
            <option value="">Şehir seçin...</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        label="Web Sitesi"
        htmlFor="company-website"
        helperText="İsteğe bağlıdır (örn. https://sirketiniz.com)"
        error={errors.website}
      >
        <input
          id="company-website"
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="https://sirketiniz.com"
          className={errors.website ? inputErrorClass : inputBaseClass}
        />
      </FormField>

      <FormField
        label="Şirket Açıklaması"
        htmlFor="company-description"
        required
        error={errors.description}
      >
        <textarea
          id="company-description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Şirketinizin sunduğu ürün/hizmetleri, çalışma kültürünü ve hedeflerini kısaca anlatın..."
          className={errors.description ? inputErrorClass : inputBaseClass}
        />
      </FormField>

      <TagInput
        label="Faaliyet Alanları"
        required
        tags={activityAreas}
        onChange={setActivityAreas}
        suggestions={ACTIVITY_SUGGESTIONS}
        placeholder="Faaliyet alanı yazıp Enter tuşuna basın..."
        error={errors.activityAreas}
      />

      <div className="pt-2 flex justify-end">
        <Button type="submit" variant="primary" size="lg" isLoading={saving}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};
