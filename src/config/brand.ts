/**
 * Merkezi Marka Yapılandırması
 * Marka adı, slogan ve yasal prototip bildirimleri buradan tek noktadan değiştirilebilir.
 */
export const BRAND_CONFIG = {
  name: 'KOBİK',
  shortName: 'KOBİK',
  slogan: 'KOBİ’ler ve Yetenekler İçin AI Destekli İşe Alım ve Kariyer Karar Destek Platformu',
  shortSlogan: 'KOBİ’ler için akıllı işe alım, adaylar için net kariyer kararları.',
  prototypeNotice:
    'Bu uygulama bir frontend prototipidir. Gösterilen veriler ve puanlar örnek niteliktedir; gerçek yapay zeka veya veritabanı bağlantısı aktif değildir.',
  aiDisclaimer:
    'Örnek Veri (Prototip): Eşleşme puanları ve mülakat analizleri bu aşamada örnek verilerle simüle edilmektedir; gerçek AI analizi yapılmamaktadır.',
} as const;
