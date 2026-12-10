/**
 * Merkezi Renk Paleti ve Tasarım Sabitleri
 * Ana marka rengi yeşil; durum, başarı ve eylem renkleri erişilebilir kontrastla tanımlanmıştır.
 */
export const THEME_COLORS = {
  marshmallowWhite: '#FFFDF8', // Genel sayfa arka planı
  brandGreen: '#15803D',       // Ana marka rengi: butonlar, aktif sekmeler, ana vurgular
  brandGreenHover: '#116932',
  brandGreenActive: '#0E582A',
  brandGreenText: '#14532D',   // Açık yeşil zeminlerde yüksek kontrastlı metin
  brandGreenSoft: '#ECFDF3',   // İkincil kart arka planları ve seçili alanlar
  brandGreenBorder: '#BBE9CE',
  accentTeal: '#0F766E',       // İkincil vurgu rengi: rozetler ve destekleyici etiketler
  accentTealSoft: '#EBF9F7',
  accentTealBorder: '#B6E5DF',
  darkCharcoal: '#1F2924',     // Başlıklar ve ana metinler
  mutedGray: '#5F6D66',        // Açıklamalar, ikincil metinler ve pasif ikonlar
  white: '#FFFFFF',            // Kartlar, formlar ve içerik alanları
  border: '#DCECE2',           // İnce kenarlık rengi
  borderSubtle: '#EAECE8',
  successBg: '#ECFDF3',
  successText: '#14532D',
  warningBg: '#FEF6E7',
  warningText: '#925808',
  dangerBg: '#FEF2F2',
  dangerText: '#B42318',
} as const;

export const STORAGE_KEYS = {
  APP_STATE: 'kobik_prototype_state_v2',
} as const;
