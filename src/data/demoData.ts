import {
  AppState,
  ApplicationStatus,
  CandidateRecord,
  CandidateStatus,
  CompanyProfile,
  EducationLevel,
  ExperienceLevel,
  JobPosting,
  PendingInterview,
  SeekerApplication,
  SeekerProfile,
  WorkModel,
} from '../types';

export const SECTORS = [
  'Bilişim ve Yazılım',
  'Üretim ve Sanayi',
  'E-Ticaret ve Perakende',
  'Lojistik ve Tedarik Zinciri',
  'Sağlık Teknolojileri',
  'Tarım ve Gıda Teknolojileri',
  'Enerji ve Sürdürülebilirlik',
  'Finans ve Danışmanlık',
  'Eğitim Teknolojileri',
  'Makine ve Otomasyon',
] as const;

export const COMPANY_SIZES = [
  '1–10 Çalışan (Mikro KOBİ)',
  '11–50 Çalışan (Küçük KOBİ)',
  '51–250 Çalışan (Orta Ölçekli KOBİ)',
  '250+ Çalışan (Büyük İşletme)',
] as const;

export const CITIES = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bursa',
  'Kocaeli',
  'Antalya',
  'Konya',
  'Eskişehir',
  'Gaziantep',
  'Kayseri',
  'Adana',
  'Uzaktan (Türkiye Geneli)',
] as const;

export const EDUCATION_LEVELS: EducationLevel[] = [
  'Lise',
  'Ön Lisans',
  'Lisans',
  'Yüksek Lisans',
  'Doktora',
];

export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Yeni Mezun / 0-1 Yıl',
  '1-3 Yıl',
  '3-5 Yıl',
  '5-8 Yıl',
  '8+ Yıl',
];

export const WORK_MODELS: WorkModel[] = ['Ofis', 'Hibrit', 'Uzaktan'];

export const CANDIDATE_STATUSES: CandidateStatus[] = [
  'Yeni başvuranlar',
  'İnceleniyor',
  'Mülakata davet edilenler',
  'Mülakata katılanlar',
  'Değerlendirilenler',
  'Olumlu',
  'Olumsuz',
];

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Başvuru Alındı',
  'İnceleniyor',
  'Mülakat Bekleniyor',
  'Değerlendirildi',
  'Olumlu',
  'Olumsuz',
];

export const EMPTY_COMPANY_PROFILE: CompanyProfile = {
  isCompleted: false,
  name: '',
  logoDataUrl: undefined,
  sector: '',
  size: '',
  city: '',
  website: '',
  description: '',
  activityAreas: [],
};

export const INITIAL_JOBS: JobPosting[] = [
  {
    id: 'job-emp-1',
    companyName: 'Şirketiniz',
    sector: 'Bilişim ve Yazılım',
    isOwnedByCurrentEmployer: true,
    title: 'Frontend Geliştirici (React & TypeScript)',
    department: 'Yazılım Geliştirme',
    description:
      'KOBİ müşterilerimize yönelik web tabanlı SaaS panellerinin tasarım sistemine uygun, erişilebilir ve yüksek performanslı arayüzlerini geliştirecek ekip arkadaşı arıyoruz.',
    qualifications:
      'React ve TypeScript ile modern arayüz geliştirme deneyimi, responsive tasarım prensiplerine hakimiyet, REST API entegrasyonu ve temiz kod alışkanlığı.',
    educationLevel: 'Lisans',
    experienceLevel: '1-3 Yıl',
    technicalSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API'],
    competencies: [
      'Problem Çözme',
      'Ekip İletişimi',
      'Sorumluluk Alma',
      'Analitik Düşünme',
    ],
    workModel: 'Hibrit',
    city: 'İstanbul',
    deadline: '2027-01-20',
    salaryRange: '48.000 TL – 62.000 TL',
    publishedAt: '2026-11-28',
    status: 'Yayında',
    applicantCount: 4,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Görüntülü AI mülakatı',
  },
  {
    id: 'job-emp-2',
    companyName: 'Şirketiniz',
    sector: 'Bilişim ve Yazılım',
    isOwnedByCurrentEmployer: true,
    title: 'Veri Analisti',
    department: 'İş Zekası ve Analitik',
    description:
      'Satış, operasyon ve müşteri davranış verilerini analiz ederek karar destek raporları ve yönetim panoları hazırlamak.',
    qualifications:
      'SQL ve veri görselleştirme araçlarında yetkinlik, istatistiksel analiz temeli, iş birimleriyle etkili iletişim becerisi.',
    educationLevel: 'Lisans',
    experienceLevel: '1-3 Yıl',
    technicalSkills: ['SQL', 'Python', 'Power BI', 'Excel', 'Veri Modelleme'],
    competencies: ['Analitik Düşünme', 'Detay Odaklılık', 'Sunum Becerisi'],
    workModel: 'Hibrit',
    city: 'Ankara',
    deadline: '2027-01-30',
    salaryRange: '45.000 TL – 58.000 TL',
    publishedAt: '2026-12-01',
    status: 'Yayında',
    applicantCount: 3,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Sözlü mülakat',
  },
  {
    id: 'job-emp-3',
    companyName: 'Şirketiniz',
    sector: 'Finans ve Danışmanlık',
    isOwnedByCurrentEmployer: true,
    title: 'Muhasebe Uzmanı',
    department: 'Finans ve Muhasebe',
    description:
      'Genel muhasebe kayıtları, e-Fatura / e-Defter süreçleri, cari hesap mutabakatları ve aylık dönem sonu mali raporlamalarının düzenli yürütülmesi.',
    qualifications:
      'Genel muhasebe ve vergi mevzuatına hakimiyet, ERP / muhasebe yazılımları ve ileri Excel kullanımı, yüksek dikkat ve raporlama disiplini.',
    educationLevel: 'Lisans',
    experienceLevel: '3-5 Yıl',
    technicalSkills: ['Genel Muhasebe', 'e-Fatura / e-Defter', 'Logo / Mikro', 'Excel'],
    competencies: ['Detay Odaklılık', 'Sorumluluk Alma', 'Analitik Düşünme'],
    workModel: 'Ofis',
    city: 'İstanbul',
    deadline: '2027-01-15',
    salaryRange: '46.000 TL – 58.000 TL',
    publishedAt: '2026-11-18',
    status: 'Yayında',
    applicantCount: 2,
    hasInterviewSimulation: true,
    defaultInterviewType: 'İK ile canlı mülakat',
  },
  {
    id: 'job-ext-1',
    companyName: 'Anadolu Akıllı Tarım Teknolojileri',
    sector: 'Tarım ve Gıda Teknolojileri',
    isOwnedByCurrentEmployer: false,
    title: 'Jr. Full-Stack Yazılım Uzmanı',
    department: 'Dijital Ürünler',
    description:
      'Tarım sensörlerinden gelen verileri çiftçiler ve işletmeler için anlaşılır ekranlara dönüştüren web platformunda görev alacak yazılım uzmanı arıyoruz.',
    qualifications:
      'React, Node.js veya Python temeli, veri tabanı sorgulama bilgisi, öğrenmeye açık ve ürün odaklı yaklaşım.',
    educationLevel: 'Lisans',
    experienceLevel: 'Yeni Mezun / 0-1 Yıl',
    technicalSkills: ['React', 'JavaScript', 'TypeScript', 'SQL', 'Git'],
    competencies: ['Hızlı Öğrenme', 'Ekip Çalışması', 'Problem Çözme'],
    workModel: 'Hibrit',
    city: 'İzmir',
    deadline: '2027-01-25',
    salaryRange: '38.000 TL – 48.000 TL',
    publishedAt: '2026-12-02',
    status: 'Yayında',
    applicantCount: 19,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Görüntülü AI mülakatı',
  },
  {
    id: 'job-ext-2',
    companyName: 'Ege Lojistik Çözümleri',
    sector: 'Lojistik ve Tedarik Zinciri',
    isOwnedByCurrentEmployer: false,
    title: 'Muhasebe Uzmanı',
    department: 'Finans ve Mali İşler',
    description:
      'Lojistik operasyonlarına ait fatura, cari mutabakat, KDV/muhtasar hazırlık ve aylık nakit akışı raporlama süreçlerinin uçtan uca takibi.',
    qualifications:
      'Tek düzen hesap planı bilgisi, e-Fatura/e-Defter deneyimi, analitik raporlama ve departmanlar arası koordinasyon becerisi.',
    educationLevel: 'Lisans',
    experienceLevel: '1-3 Yıl',
    technicalSkills: ['Genel Muhasebe', 'e-Fatura', 'Excel', 'Cari Mutabakat'],
    competencies: ['Detay Odaklılık', 'Planlama', 'Analitik Düşünme'],
    workModel: 'Ofis',
    city: 'Bursa',
    deadline: '2027-01-18',
    salaryRange: '44.000 TL – 55.000 TL',
    publishedAt: '2026-11-29',
    status: 'Yayında',
    applicantCount: 12,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Sözlü mülakat',
  },
  {
    id: 'job-ext-3',
    companyName: 'Poyraz Medikal Yazılım',
    sector: 'Sağlık Teknolojileri',
    isOwnedByCurrentEmployer: false,
    title: 'UI / UX Tasarımcı',
    department: 'Ürün Tasarımı',
    description:
      'Klinik ve poliklinikler için geliştirilen hasta takip arayüzlerinin kullanıcı deneyimi araştırmalarını ve tasarım sistemini oluşturmak.',
    qualifications:
      'Figma ile bileşen kütüphanesi oluşturma deneyimi, kullanıcı testi süreçleri, erişilebilirlik standartları bilgisi.',
    educationLevel: 'Lisans',
    experienceLevel: '1-3 Yıl',
    technicalSkills: [
      'Figma',
      'Tasarım Sistemleri',
      'Prototipleme',
      'Kullanılabilirlik Testi',
    ],
    competencies: ['Kullanıcı Empatisi', 'Görsel Hiyerarşi', 'İş Birliği'],
    workModel: 'Uzaktan',
    city: 'Uzaktan (Türkiye Geneli)',
    deadline: '2027-02-05',
    salaryRange: '50.000 TL – 64.000 TL',
    publishedAt: '2026-12-03',
    status: 'Yayında',
    applicantCount: 24,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Görüntülü AI mülakatı',
  },
  {
    id: 'job-ext-4',
    companyName: 'Vadi Enerji Sistemleri',
    sector: 'Enerji ve Sürdürülebilirlik',
    isOwnedByCurrentEmployer: false,
    title: 'Proje ve Müşteri Başarı Uzmanı',
    department: 'Müşteri Başarısı',
    description:
      'Güneş enerjisi izleme yazılımını kullanan KOBİ müşterilerinin kurulum sonrası adaptasyonunu yönetmek ve düzenli geri bildirim toplamak.',
    qualifications:
      'B2B müşteri iletişimi deneyimi, temel proje takip araçlarına hakimiyet, çözüm odaklı iletişim.',
    educationLevel: 'Ön Lisans',
    experienceLevel: '1-3 Yıl',
    technicalSkills: ['CRM', 'Proje Takibi', 'Raporlama', 'Müşteri İlişkileri'],
    competencies: ['İletişim', 'Zaman Yönetimi', 'Çözüm Odaklılık'],
    workModel: 'Hibrit',
    city: 'Ankara',
    deadline: '2027-01-28',
    salaryRange: '40.000 TL – 50.000 TL',
    publishedAt: '2026-12-04',
    status: 'Yayında',
    applicantCount: 9,
    hasInterviewSimulation: true,
    defaultInterviewType: 'Sözlü mülakat',
  },
];

export const INITIAL_CANDIDATES: CandidateRecord[] = [
  {
    id: 'cand-1',
    fullName: 'Zeynep Karahan',
    avatarInitials: 'ZK',
    email: 'zeynep.karahan@ornek.com',
    phone: '0532 410 22 18',
    city: 'İstanbul',
    targetJobId: 'job-emp-1',
    targetJobTitle: 'Frontend Geliştirici (React & TypeScript)',
    applied: true,
    appliedAt: '2026-12-03',
    status: 'Yeni başvuranlar',
    educationSummary: 'İstanbul Teknik Üniversitesi — Bilgisayar Mühendisliği (Lisans)',
    experienceSummary: '2.5 Yıl — SaaS Frontend Geliştirici (KOBİ Ürünleri)',
    technicalSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API', 'Vitest'],
    competencies: ['Problem Çözme', 'Ekip İletişimi', 'Sorumluluk Alma'],
    match: {
      overall: 92,
      education: 96,
      experience: 88,
      technicalSkills: 95,
      competencies: 89,
      summary:
        'React ve TypeScript teknoloji yığını ile yüksek teknik örtüşme; KOBİ SaaS deneyimi pozisyon beklentileriyle doğrudan uyumlu (Örnek değerlendirme).',
    },
    cvFile: {
      name: 'Zeynep_Karahan_CV.pdf',
      sizeLabel: '420 KB',
      type: 'pdf',
      uploadedAt: '2026-12-03',
      previewText:
        'ZEYNEP KARAHAN — Frontend Geliştirici\nİstanbul | zeynep.karahan@ornek.com\n\nÖZET:\n2.5 yıldır B2B SaaS uygulamaları için React ve TypeScript tabanlı tasarım sistemleri ve kullanıcı panelleri geliştiriyorum.',
    },
    isDemoData: true,
  },
  {
    id: 'cand-2',
    fullName: 'Emre Yıldırım',
    avatarInitials: 'EY',
    email: 'emre.yildirim@ornek.com',
    phone: '0541 288 19 04',
    city: 'İstanbul',
    targetJobId: 'job-emp-1',
    targetJobTitle: 'Frontend Geliştirici (React & TypeScript)',
    applied: true,
    appliedAt: '2026-12-01',
    status: 'İnceleniyor',
    educationSummary: 'Yıldız Teknik Üniversitesi — Yazılım Mühendisliği (Lisans)',
    experienceSummary: '2 Yıl — Arayüz Geliştirici',
    technicalSkills: ['React', 'JavaScript', 'CSS', 'Git', 'Next.js'],
    competencies: ['Analitik Düşünme', 'Hızlı Öğrenme', 'Ekip İletişimi'],
    match: {
      overall: 84,
      education: 92,
      experience: 80,
      technicalSkills: 82,
      competencies: 84,
      summary:
        'Güçlü React altyapısı mevcut; TypeScript derinliği orta seviyede olup hızlı adaptasyon potansiyeli gösteriyor (Örnek değerlendirme).',
    },
    cvFile: {
      name: 'Emre_Yildirim_Ozgecmis.docx',
      sizeLabel: '285 KB',
      type: 'docx',
      uploadedAt: '2026-12-01',
      previewText:
        'EMRE YILDIRIM — Arayüz Geliştirici\nİstanbul | emre.yildirim@ornek.com\n\nBECERİLER:\nReact, JavaScript, Next.js, Tailwind CSS, Git.',
    },
    isDemoData: true,
  },
  {
    id: 'cand-3',
    fullName: 'Selin Aksoy',
    avatarInitials: 'SA',
    email: 'selin.aksoy@ornek.com',
    phone: '0535 790 61 12',
    city: 'Ankara',
    targetJobId: 'job-emp-2',
    targetJobTitle: 'Veri Analisti',
    applied: true,
    appliedAt: '2026-12-02',
    status: 'Mülakata davet edilenler',
    educationSummary: 'ODTÜ — İstatistik (Lisans)',
    experienceSummary: '3 Yıl — İş Zekası ve Raporlama Uzmanı',
    technicalSkills: ['SQL', 'Python', 'Power BI', 'Excel', 'Veri Modelleme'],
    competencies: ['Analitik Düşünme', 'Detay Odaklılık', 'Sunum Becerisi'],
    match: {
      overall: 94,
      education: 98,
      experience: 92,
      technicalSkills: 94,
      competencies: 91,
      summary:
        'İstatistik eğitimi ve Power BI/SQL tecrübesi ilan gereksinimlerinin tamamını karşılıyor (Örnek değerlendirme).',
    },
    cvFile: {
      name: 'Selin_Aksoy_Veri_Analisti.pdf',
      sizeLabel: '510 KB',
      type: 'pdf',
      uploadedAt: '2026-12-02',
      previewText:
        'SELİN AKSOY — Veri Analisti\nAnkara | selin.aksoy@ornek.com\n\nDENEYİM:\n• Başkent Perakende Grubu (2023–2026): KPI yönetim panoları, SQL sorgu optimizasyonu ve talep tahmini.',
    },
    isDemoData: true,
  },
  {
    id: 'cand-4',
    fullName: 'Burak Demirtaş',
    avatarInitials: 'BD',
    email: 'burak.demirtas@ornek.com',
    phone: '0538 612 40 77',
    city: 'Ankara',
    targetJobId: 'job-emp-2',
    targetJobTitle: 'Veri Analisti',
    applied: true,
    appliedAt: '2026-11-30',
    status: 'Mülakata katılanlar',
    educationSummary: 'Hacettepe Üniversitesi — Endüstri Mühendisliği (Lisans)',
    experienceSummary: '2 Yıl — Operasyon Analisti',
    technicalSkills: ['SQL', 'Excel', 'Power BI', 'Python'],
    competencies: ['Analitik Düşünme', 'Planlama', 'Problem Çözme'],
    match: {
      overall: 86,
      education: 90,
      experience: 82,
      technicalSkills: 85,
      competencies: 88,
      summary:
        'Operasyonel veri modelleme ve raporlama tecrübesi güçlü; mülakat aşamasında iletişimi yüksek bulundu (Örnek değerlendirme).',
    },
    cvFile: {
      name: 'Burak_Demirtas_CV.pdf',
      sizeLabel: '360 KB',
      type: 'pdf',
      uploadedAt: '2026-11-30',
      previewText:
        'BURAK DEMİRTAŞ — Operasyon & Veri Analisti\nAnkara | burak.demirtas@ornek.com',
    },
    interviewResult: {
      id: 'rep-cand-4',
      positionTitle: 'Veri Analisti',
      companyName: 'Şirketiniz',
      completedAt: '2026-12-02',
      interviewType: 'Sözlü mülakat',
      sampleScore: 86,
      overallAssessment:
        'Veri Analisti pozisyonu kapsamında aday veri temizleme, SQL doğrulama ve yönetim raporlaması konularında düzenli ve uygulamaya dönük yanıtlar vermiştir.',
      strengths: [
        'Kaynak veri doğrulama adımlarını net ve sistematik biçimde açıkladı',
        'Operasyon verilerini karar vericiler için sadeleştirme deneyimi güçlü',
      ],
      improvementAreas: [
        'İstatistiksel hipotez testi örnekleri daha ayrıntılı paylaşılabilir',
      ],
      questionAnalyses: [
        {
          questionId: 'b-1',
          question:
            'Ham ve eksik verilerden güvenilir bir yönetim raporu oluştururken hangi adımları izlersiniz?',
          expectedCriteria:
            'Veri kalitesi kontrolü, mükerrer/eksik kayıt temizliği, tutarlı KPI tanımı ve tekrarlanabilir raporlama.',
          candidateAnswer:
            'Önce ERP ve satış tablolarındaki eksik ya da tekrar eden kayıtları SQL sorgularıyla ayrıştırıyorum. Ardından finans ve operasyon ekipleriyle KPI tanımını netleştirip Power BI üzerinde haftalık otomatik yenilenen rapor hazırlıyorum.',
          score: 90,
          verdict: 'Güçlü Uyum',
          rationale:
            'Hem teknik veri temizleme adımlarını hem de paydaşlarla KPI hizalamasını doğrudan örneklendirdi.',
        },
        {
          questionId: 'b-2',
          question:
            'Teknik olmayan iş birimlerine karmaşık bir analiz sonucunu nasıl aktarırsınız?',
          expectedCriteria:
            'Jargondan uzak anlatım, görsel özet ve doğrudan iş kararına bağlanan somut öneriler.',
          candidateAnswer:
            'Sorgu detaylarına girmeden önce ana sorunun maliyet veya teslimat süresine etkisini tek grafikle gösteriyor, ardından iki uygulanabilir aksiyon öneriyorum.',
          score: 82,
          verdict: 'Güçlü Uyum',
          rationale:
            'İş etkisine odaklanan sade iletişim yaklaşımı pozisyon beklentisiyle uyumlu.',
        },
      ],
      summaryNote:
        'AI destekli mülakat değerlendirme özetidir. Nihai karar yetkili İK ve birim yöneticisi tarafından verilir.',
      photoVerified: true,
    },
    isDemoData: true,
  },
  {
    id: 'cand-5',
    fullName: 'Merve Öztürk',
    avatarInitials: 'MÖ',
    email: 'merve.ozturk@ornek.com',
    phone: '0533 904 15 33',
    city: 'İstanbul',
    targetJobId: 'job-emp-1',
    targetJobTitle: 'Frontend Geliştirici (React & TypeScript)',
    applied: true,
    appliedAt: '2026-11-29',
    status: 'Değerlendirilenler',
    educationSummary: 'Marmara Üniversitesi — Yönetim Bilişim Sistemleri (Lisans)',
    experienceSummary: '3 Yıl — Frontend & UI Geliştirici',
    technicalSkills: ['React', 'TypeScript', 'Figma', 'Tailwind CSS', 'REST API'],
    competencies: ['Ekip İletişimi', 'Kullanıcı Odaklılık', 'Sorumluluk Alma'],
    match: {
      overall: 89,
      education: 85,
      experience: 92,
      technicalSkills: 90,
      competencies: 90,
      summary:
        'Tasarım sistemleri ve React geliştirme tecrübesi dengeli; görüntülü AI mülakatı değerlendirmesi tamamlandı.',
    },
    cvFile: {
      name: 'Merve_Ozturk_CV.pdf',
      sizeLabel: '475 KB',
      type: 'pdf',
      uploadedAt: '2026-11-29',
      previewText:
        'MERVE ÖZTÜRK — Frontend & UI Geliştirici\nİstanbul | merve.ozturk@ornek.com',
    },
    interviewResult: {
      id: 'rep-cand-5',
      positionTitle: 'Frontend Geliştirici (React & TypeScript)',
      companyName: 'Şirketiniz',
      completedAt: '2026-12-01',
      interviewType: 'Görüntülü AI mülakatı',
      sampleScore: 90,
      overallAssessment:
        'Görüntülü AI mülakatında aday bileşen mimarisi, erişilebilirlik ve ekip içi iletişim başlıklarında yüksek pozisyon uyumu sergilemiştir.',
      strengths: [
        'Tasarım sistemi ve form erişilebilirliği konusunda net uygulama deneyimi',
        'Canlı hata yönetimi ve ekip iletişimi örnekleri somut ve ölçülebilir',
      ],
      improvementAreas: [
        'Büyük veri tablolarında sanallaştırma (virtualization) stratejileri derinleştirilebilir',
      ],
      questionAnalyses: [
        {
          questionId: 'm-1',
          question:
            'Karmaşık bir form veya veri ekranında hem performansı hem de kullanıcı deneyimini nasıl dengelersiniz?',
          expectedCriteria:
            'Bileşen ayrımı, gereksiz render azaltma, net form doğrulama ve yükleniyor/hata durumlarının yönetimi.',
          candidateAnswer:
            'Form bölümlerini bağımsız bileşenlere ayırıp sadece ilgili alanın güncellenmesini sağlıyorum. Doğrulama mesajlarını alanın hemen altında açık dille gösteriyor, yükleme ve hata durumlarını da tasarım sistemine dahil ediyorum.',
          score: 92,
          verdict: 'Güçlü Uyum',
          rationale:
            'Performans ve erişilebilir kullanıcı deneyimi dengesini gerçek geliştirme pratikleriyle açıkladı.',
        },
        {
          questionId: 'm-2',
          question:
            'Belirsiz bir ürün gereksiniminde geliştirme öncesinde nasıl netlik sağlarsınız?',
          expectedCriteria:
            'Uç durumları erken sorgulama, tasarım/ürün ekibiyle hızlı hizalanma ve kapsam bölme.',
          candidateAnswer:
            'Ekrandaki boş durum, yetki reddi ve mobil kırılım gibi eksik senaryoları çıkarıp tasarım ve ürün sorumlusuyla 15 dakikalık netleştirme yapıyorum.',
          score: 88,
          verdict: 'Güçlü Uyum',
          rationale:
            'Uç durumları geliştirme öncesi tespit etme alışkanlığı ekip verimliliği açısından güçlü bir sinyal.',
        },
      ],
      summaryNote:
        'AI destekli mülakat değerlendirme özetidir. Nihai karar yetkili İK ve birim yöneticisi tarafından verilir.',
      photoVerified: true,
    },
    isDemoData: true,
  },
  {
    id: 'cand-6',
    fullName: 'Kaan Çetin',
    avatarInitials: 'KÇ',
    email: 'kaan.cetin@ornek.com',
    phone: '0530 441 88 21',
    city: 'İstanbul',
    targetJobId: 'job-emp-3',
    targetJobTitle: 'Muhasebe Uzmanı',
    applied: true,
    appliedAt: '2026-11-22',
    status: 'Olumlu',
    educationSummary: 'İstanbul Üniversitesi — Maliye (Lisans)',
    experienceSummary: '4 Yıl — Genel Muhasebe ve Raporlama Uzmanı',
    technicalSkills: ['Genel Muhasebe', 'e-Fatura / e-Defter', 'Logo / Mikro', 'Excel'],
    competencies: ['Detay Odaklılık', 'Sorumluluk Alma', 'Analitik Düşünme'],
    match: {
      overall: 91,
      education: 90,
      experience: 94,
      technicalSkills: 88,
      competencies: 93,
      summary:
        'KOBİ ölçeğinde dönem sonu kapanış, e-Defter ve mutabakat süreçlerinde kanıtlanmış deneyim.',
    },
    cvFile: {
      name: 'Kaan_Cetin_Muhasebe_CV.pdf',
      sizeLabel: '310 KB',
      type: 'pdf',
      uploadedAt: '2026-11-22',
      previewText:
        'KAAN ÇETİN — Muhasebe Uzmanı\nİstanbul | kaan.cetin@ornek.com\n\nDENEYİM:\n• MegaMakine Sanayi (2022–2026): Aylık kapanış, e-Defter, cari mutabakat ve bütçe takibi.',
    },
    interviewResult: {
      id: 'rep-cand-6',
      positionTitle: 'Muhasebe Uzmanı',
      companyName: 'Şirketiniz',
      completedAt: '2026-11-26',
      interviewType: 'İK ile canlı mülakat',
      sampleScore: 93,
      overallAssessment:
        'Muhasebe Uzmanı pozisyonu için gerçekleştirilen canlı İK mülakatında aday mevzuat hakimiyeti, dönem sonu disiplin ve yönetim raporlaması alanlarında üst düzey yeterlilik göstermiştir.',
      strengths: [
        'e-Fatura, e-Defter ve beyanname öncesi kontrol süreçleri oldukça sistematik',
        'Nakit akışı ve yaşlandırma raporlamasında yönetim beklentisini doğru anlıyor',
      ],
      improvementAreas: [
        'Çoklu şube konsolidasyon senaryolarında otomasyon araçları kullanımı geliştirilebilir',
      ],
      questionAnalyses: [
        {
          questionId: 'k-1',
          question:
            'Aylık dönem sonu kapanış ve e-fatura/mutabakat süreçlerini hatasız yürütmek için nasıl bir kontrol düzeni kurarsınız?',
          expectedCriteria:
            'Beyanname takvimi disiplini, banka-cari çift kontrolü, e-Fatura/e-Defter uyumu.',
          candidateAnswer:
            'Her ayın ilk iş haftasında banka, cari ve stok mutabakatlarını kontrol listesiyle kapatıp e-Fatura kayıtlarıyla çapraz doğrulama yapıyorum. Beyanname öncesi tüm istisna kayıtlarını ikinci kez gözden geçiriyorum.',
          score: 94,
          verdict: 'Güçlü Uyum',
          rationale:
            'Kapanış takvimi ve çapraz doğrulama adımları doğrudan pozisyonun hata-sıfır beklentisiyle örtüşüyor.',
        },
        {
          questionId: 'k-2',
          question:
            'Yönetimin nakit akışı ve maliyet takibi kararlarını desteklemek için hangi temel finansal raporları sunarsınız?',
          expectedCriteria:
            'Nakit akışı, alacak-borç yaşlandırma ve bütçe-gerçekleşen fark analizi.',
          candidateAnswer:
            'Haftalık tahsilat-ödeme nakit akışı ve 30-60-90 gün alacak yaşlandırma tablosunu yönetime tek sayfada özetleyerek kritik sapmaları önceden işaretliyorum.',
          score: 92,
          verdict: 'Güçlü Uyum',
          rationale:
            'Karar destek odaklı ve sade finansal raporlama yaklaşımı oldukça güçlü.',
        },
      ],
      summaryNote:
        'İK canlı görüşmesi sonrası oluşturulan yapılandırılmış AI değerlendirme raporudur.',
      photoVerified: true,
    },
    isDemoData: true,
  },
  {
    id: 'cand-7',
    fullName: 'Caner Polat',
    avatarInitials: 'CP',
    email: 'caner.polat@ornek.com',
    phone: '0544 129 73 50',
    city: 'İzmir',
    targetJobId: 'job-emp-2',
    targetJobTitle: 'Veri Analisti',
    applied: true,
    appliedAt: '2026-11-27',
    status: 'Olumsuz',
    educationSummary: 'Ege Üniversitesi — İşletme (Lisans)',
    experienceSummary: '1 Yıl — Satış Destek Uzmanı',
    technicalSkills: ['Excel', 'CRM', 'Raporlama'],
    competencies: ['İletişim', 'Zaman Yönetimi'],
    match: {
      overall: 61,
      education: 74,
      experience: 55,
      technicalSkills: 52,
      competencies: 72,
      summary:
        'Excel raporlama bilgisi mevcut ancak pozisyonun beklediği SQL ve Python yetkinliği henüz başlangıç düzeyinde (Örnek değerlendirme).',
    },
    cvFile: {
      name: 'Caner_Polat_CV.docx',
      sizeLabel: '215 KB',
      type: 'docx',
      uploadedAt: '2026-11-27',
      previewText:
        'CANER POLAT — Satış Destek & Raporlama\nİzmir | caner.polat@ornek.com',
    },
    isDemoData: true,
  },
  {
    id: 'cand-match-1',
    fullName: 'Deniz Arslan',
    avatarInitials: 'DA',
    email: 'deniz.arslan@ornek.com',
    phone: '0536 802 14 90',
    city: 'İstanbul',
    targetJobId: 'job-emp-1',
    targetJobTitle: 'Frontend Geliştirici (React & TypeScript)',
    applied: false,
    status: 'Yeni başvuranlar',
    educationSummary: 'Boğaziçi Üniversitesi — Yönetim Bilişim Sistemleri (Lisans)',
    experienceSummary: '3 Yıl — Frontend Geliştirici',
    technicalSkills: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Git'],
    competencies: ['Problem Çözme', 'Analitik Düşünme', 'Sorumluluk Alma'],
    match: {
      overall: 95,
      education: 94,
      experience: 96,
      technicalSkills: 97,
      competencies: 92,
      summary:
        'İlana henüz başvurmadı; profilindeki React/TypeScript ve tasarım sistemi deneyimi pozisyonla çok yüksek uyum gösteriyor (Örnek eşleşme).',
    },
    cvFile: {
      name: 'Deniz_Arslan_CV.pdf',
      sizeLabel: '390 KB',
      type: 'pdf',
      uploadedAt: '2026-11-25',
      previewText:
        'DENİZ ARSLAN — Frontend Geliştirici\nİstanbul | deniz.arslan@ornek.com',
    },
    isDemoData: true,
  },
  {
    id: 'cand-match-2',
    fullName: 'Elif Nur Şahin',
    avatarInitials: 'EŞ',
    email: 'elif.sahin@ornek.com',
    phone: '0539 331 54 11',
    city: 'Ankara',
    targetJobId: 'job-emp-2',
    targetJobTitle: 'Veri Analisti',
    applied: false,
    status: 'Yeni başvuranlar',
    educationSummary: 'Ankara Üniversitesi — Matematik (Lisans) & Veri Bilimi (Yüksek Lisans)',
    experienceSummary: '2.5 Yıl — İş Zekası Analisti',
    technicalSkills: ['SQL', 'Python', 'Power BI', 'Veri Modelleme', 'Excel'],
    competencies: ['Analitik Düşünme', 'Detay Odaklılık', 'Sunum Becerisi'],
    match: {
      overall: 91,
      education: 97,
      experience: 86,
      technicalSkills: 93,
      competencies: 89,
      summary:
        'Henüz başvurmamış yüksek uyumlu aday; veri bilimi yüksek lisansı ve SQL/Power BI tecrübesiyle öne çıkıyor (Örnek eşleşme).',
    },
    cvFile: {
      name: 'Elif_Nur_Sahin_CV.pdf',
      sizeLabel: '445 KB',
      type: 'pdf',
      uploadedAt: '2026-11-20',
      previewText:
        'ELİF NUR ŞAHİN — İş Zekası ve Veri Analisti\nAnkara | elif.sahin@ornek.com',
    },
    isDemoData: true,
  },
];

export const INITIAL_SEEKER_PROFILE: SeekerProfile = {
  fullName: 'Ayşe Yılmaz',
  photoDataUrl: undefined,
  email: 'ayse.yilmaz@ornek.com',
  phone: '0534 620 48 15',
  city: 'İstanbul',
  educations: [
    {
      id: 'edu-1',
      school: 'İstanbul Teknik Üniversitesi',
      department: 'Endüstri Mühendisliği',
      degree: 'Lisans',
      startYear: '2020',
      endYear: '2024',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      company: 'Kuzey Yazılım Çözümleri',
      role: 'Jr. Frontend & Ürün Analisti',
      startDate: '2024-07',
      endDate: 'Devam Ediyor',
      description:
        'KOBİ müşterileri için geliştirilen raporlama ekranlarında React bileşenleri ve kullanıcı gereksinim dokümanları hazırladım.',
    },
  ],
  internships: [],
  projects: [
    {
      id: 'proj-1',
      title: 'KOBİ Stok ve Sipariş Karar Paneli',
      role: 'Frontend Geliştirici',
      description:
        'Küçük işletmelerin kritik stok seviyelerini takip edebildiği responsive web arayüzü prototipi.',
      technologies: 'React, TypeScript, Tailwind CSS, SQL',
    },
  ],
  technicalSkills: ['React', 'TypeScript', 'SQL', 'Tailwind CSS', 'Figma'],
  competencies: ['Analitik Düşünme', 'Problem Çözme', 'Ekip İletişimi'],
  languages: [
    {
      id: 'lang-1',
      language: 'İngilizce',
      level: 'İleri (C1-C2)',
    },
  ],
  certificates: [],
  cvFile: undefined,
};

export const INITIAL_APPLICATIONS: SeekerApplication[] = [
  {
    id: 'app-1',
    jobId: 'job-ext-1',
    jobTitle: 'Jr. Full-Stack Yazılım Uzmanı',
    companyName: 'Anadolu Akıllı Tarım Teknolojileri',
    city: 'İzmir',
    workModel: 'Hibrit',
    appliedAt: '2026-12-03',
    status: 'Mülakat Bekleniyor',
    pendingInterviewId: 'int-1',
    isDemoData: true,
  },
  {
    id: 'app-2',
    jobId: 'job-ext-2',
    jobTitle: 'Muhasebe Uzmanı',
    companyName: 'Ege Lojistik Çözümleri',
    city: 'Bursa',
    workModel: 'Ofis',
    appliedAt: '2026-11-30',
    status: 'Mülakat Bekleniyor',
    pendingInterviewId: 'int-2',
    isDemoData: true,
  },
  {
    id: 'app-3',
    jobId: 'job-ext-3',
    jobTitle: 'UI / UX Tasarımcı',
    companyName: 'Poyraz Medikal Yazılım',
    city: 'Uzaktan (Türkiye Geneli)',
    workModel: 'Uzaktan',
    appliedAt: '2026-11-26',
    status: 'Değerlendirildi',
    interviewResult: {
      id: 'rep-app-3',
      positionTitle: 'UI / UX Tasarımcı',
      companyName: 'Poyraz Medikal Yazılım',
      completedAt: '2026-11-29',
      interviewType: 'Görüntülü AI mülakatı',
      sampleScore: 87,
      overallAssessment:
        'UI / UX Tasarımcı pozisyonu için gerçekleştirilen görüntülü AI mülakatında aday tasarım sistemi tutarlılığı, sade kullanıcı akışları ve paydaş iletişimi alanlarında güçlü bir performans göstermiştir.',
      strengths: [
        'Tasarım sistemleri ve bileşen tutarlılığı konusunda yapılandırılmış yaklaşım',
        'KOBİ kullanıcılarının sade arayüz beklentilerini doğru analiz etme',
        'Süre yönetimini dengeli kullanarak soruları eksiksiz yanıtlama',
      ],
      improvementAreas: [
        'Erişilebilirlik (WCAG) test metriklerine daha somut örnekler eklenebilir',
        'Kullanıcı araştırması sonuçlarını sayısal KPI’larla ilişkilendirme pratiği geliştirilebilir',
      ],
      questionAnalyses: [
        {
          questionId: 'ui-1',
          question:
            'Klinik takip arayüzü gibi kritik bir üründe bileşen tutarlılığını ve hızını nasıl korursunuz?',
          expectedCriteria:
            'Figma tasarım jetonları (tokens), yeniden kullanılabilir bileşen standartları, hata ve boş durum tasarımlarının belgelenmesi.',
          candidateAnswer:
            'Öncelikle renk, tipografi ve boşluk kurallarını ortak bileşen kütüphanesinde sabitliyorum. Her bileşenin normal, yükleniyor ve hata durumlarını tek dokümanda geliştirici ekiple paylaşıyorum.',
          score: 91,
          verdict: 'Güçlü Uyum',
          rationale:
            'Tasarım sistemini yalnızca görsel değil, durum yönetimi ve geliştirici iş birliğiyle birlikte ele alması pozisyonla yüksek uyum gösteriyor.',
        },
        {
          questionId: 'ui-2',
          question:
            'Kullanıcı testi sırasında beklenmedik bir kullanım zorluğu fark ettiğinizde revizyonu nasıl önceliklendirirsiniz?',
          expectedCriteria:
            'Sorunun sıklığı ve görev tamamlama etkisine göre önceliklendirme, hızlı prototip ile doğrulama.',
          candidateAnswer:
            'Görev tamamlamayı engelleyen sorunları ilk sıraya alıyor, küçük görsel iyileştirmeleri sonraki sprinte bırakıyorum. Düzenleme sonrası tekrar kısa bir kullanıcı kontrolü yapıyorum.',
          score: 83,
          verdict: 'Güçlü Uyum',
          rationale:
            'Etki temelli önceliklendirme doğru; sayısal başarı ölçütü eklenmesi yanıtı daha da güçlendirebilir.',
        },
      ],
      summaryNote:
        'Bu değerlendirme prototip kapsamında oluşturulmuş örnek mülakat çıktısıdır; gerçek AI analizi yapılmamıştır.',
      photoVerified: true,
    },
    isDemoData: true,
  },
];

export const INITIAL_PENDING_INTERVIEWS: PendingInterview[] = [
  {
    id: 'int-1',
    applicationId: 'app-1',
    jobId: 'job-ext-1',
    companyName: 'Anadolu Akıllı Tarım Teknolojileri',
    jobTitle: 'Jr. Full-Stack Yazılım Uzmanı',
    jobDescription:
      'Tarım sensörlerinden gelen verileri çiftçiler ve işletmeler için anlaşılır ekranlara dönüştüren web platformunda görev alacak yazılım uzmanı.',
    moduleType: 'video_ai_interview',
    interviewType: 'Görüntülü AI mülakatı',
    deadline: '2026-12-20',
    remainingTimeLabel: '4 gün 12 saat kaldı',
    durationMinutes: 15,
    questions: [
      'Jr. Full-Stack Yazılım Uzmanı olarak karmaşık bir form veya veri ekranında hem performansı hem de kullanıcı deneyimini nasıl dengelersiniz?',
      'Tasarım veya ürün ekibiyle belirsiz bir gereksinimle karşılaştığınızda geliştirme öncesinde nasıl netlik sağlarsınız?',
      'Canlı ortamda beklenmedik bir hata çıktığında kök nedeni tespit etme ve tekrarını önleme yaklaşımınız nedir?',
    ],
    completed: false,
    isDemoData: true,
  },
  {
    id: 'int-2',
    applicationId: 'app-2',
    jobId: 'job-ext-2',
    companyName: 'Ege Lojistik Çözümleri',
    jobTitle: 'Muhasebe Uzmanı',
    jobDescription:
      'Lojistik operasyonlarına ait fatura, cari mutabakat, KDV/muhtasar hazırlık ve aylık nakit akışı raporlama süreçlerinin uçtan uca takibi.',
    moduleType: 'hr_live_interview',
    interviewType: 'İK ile canlı mülakat',
    requestedByEmployer: true,
    hrRepresentative: 'Selin Demir — İnsan Kaynakları Uzmanı',
    scheduledNote: 'İşveren modülünden canlı İK mülakatı talep edildi — Pozisyon bilgisi otomatik dolduruldu.',
    deadline: '2026-12-18',
    remainingTimeLabel: '2 gün 18 saat kaldı',
    durationMinutes: 20,
    questions: [
      'Muhasebe Uzmanı rolünde aylık dönem sonu kapanış ve e-fatura/mutabakat süreçlerini hatasız yürütmek için nasıl bir kontrol düzeni kurarsınız?',
      'Kayıtlarda tutarsızlık veya eksik belge fark ettiğinizde ilgili departmanlarla çözüm sürecini nasıl yönetirsiniz?',
      'Yönetimin nakit akışı ve maliyet takibi kararlarını desteklemek için hangi temel finansal raporları nasıl sunarsınız?',
    ],
    completed: false,
    isDemoData: true,
  },
];

export const createInitialAppState = (): AppState => ({
  isAuthenticated: false,
  user: null,
  role: null,
  companyProfile: EMPTY_COMPANY_PROFILE,
  jobs: INITIAL_JOBS,
  candidates: INITIAL_CANDIDATES,
  seekerProfile: INITIAL_SEEKER_PROFILE,
  applications: INITIAL_APPLICATIONS,
  pendingInterviews: INITIAL_PENDING_INTERVIEWS,
});
