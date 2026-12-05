/**
 * Merkezi Renk Paleti ve Tasarım Sabitleri
 * Tasarım kuralları gereği gradient kullanılmaz; tüm uygulama bu sabitlerle tutarlı çalışır.
 */
export const THEME_COLORS = {
  marshmallowWhite: '#FFFDF8', // Genel sayfa arka planı
  galacticViolet: '#6C4AB6',   // Ana butonlar, aktif sekmeler, bağlantılar
  galacticVioletHover: '#593A9E',
  bubblegumPink: '#F4A6C1',    // Yalnızca vurgular, küçük rozetler, önemli bildirimler
  bubblegumPinkSoft: '#FDF0F5',
  softLavender: '#EEE8FA',     // İkincil kart arka planları ve seçili alanlar
  darkCharcoal: '#292633',     // Başlıklar ve ana metinler
  mutedGray: '#85818D',        // Açıklamalar, ikincil metinler ve pasif ikonlar
  white: '#FFFFFF',            // Kartlar, formlar ve içerik alanları
  border: '#E7E2F0',           // İnce kenarlık rengi
  borderSubtle: '#EFECE6',
  successBg: '#EDF7F1',
  successText: '#1F6E43',
  warningBg: '#FEF6E7',
  warningText: '#9A6310',
  dangerBg: '#FDEEEF',
  dangerText: '#B5384B',
} as const;

export const STORAGE_KEYS = {
  APP_STATE: 'kobik_prototype_state_v1',
} as const;
