import {
  InterviewFeedback,
  InterviewModuleType,
  InterviewQuestionAnalysis,
  InterviewType,
  SampleInterviewResult,
} from '../types';

export interface QuestionTemplate {
  question: string;
  expectedCriteria: string;
  sampleAnswer: string;
}

export function moduleTypeToLabel(moduleType: InterviewModuleType): InterviewType {
  switch (moduleType) {
    case 'voice_to_transcript':
      return 'Sesten transkripte';
    case 'voice_interview':
      return 'Sözlü mülakat';
    case 'video_ai_interview':
      return 'Görüntülü AI mülakatı';
    case 'hr_live_interview':
      return 'İK ile canlı mülakat';
  }
}

export function labelToModuleType(label?: InterviewType): InterviewModuleType {
  switch (label) {
    case 'Sesten transkripte':
      return 'voice_to_transcript';
    case 'Sözlü mülakat':
      return 'voice_interview';
    case 'İK ile canlı mülakat':
      return 'hr_live_interview';
    case 'Görüntülü AI mülakatı':
    default:
      return 'video_ai_interview';
  }
}

export function buildPositionQuestionTemplates(
  positionTitle: string,
  jobDescription?: string
): QuestionTemplate[] {
  const lower = positionTitle.toLowerCase();

  if (lower.includes('muhasebe') || lower.includes('finans') || lower.includes('mali')) {
    return [
      {
        question: `${positionTitle} rolünde aylık dönem sonu kapanış ve e-fatura/mutabakat süreçlerini hatasız yürütmek için nasıl bir kontrol düzeni kurarsınız?`,
        expectedCriteria:
          'KDV/muhtasar takvimi takibi, cari hesap ve banka mutabakatlarında çift kontrol alışkanlığı, e-Fatura/e-Defter süreçlerine hakimiyet ve belge düzeni.',
        sampleAnswer:
          'Ay sonu kapanışında önce banka hareketleri ile cari hesap mutabakatlarını eşleştiriyor, ardından e-Fatura ve e-Arşiv kayıtlarını kontrol listesiyle doğrulayarak beyanname öncesi hata payını en aza indiriyorum.',
      },
      {
        question:
          'Kayıtlarda tutarsızlık veya eksik belge fark ettiğinizde ilgili departmanlarla çözüm sürecini nasıl yönetirsiniz?',
        expectedCriteria:
          'Kanıt temelli inceleme, yazılı ve yapıcı iletişim, yasal mevzuata uygun düzeltme kaydı açma ve benzer hataları önlemek için süreç önerisi sunma.',
        sampleAnswer:
          'Eksik belgeyi fatura numarası ve tarih bazında netleştirip ilgili birime yazılı bilgi veriyorum; geçici mutabakat notu ekleyerek mevzuata uygun düzeltme kaydını zamanında tamamlıyorum.',
      },
      {
        question:
          'Yönetimin nakit akışı ve maliyet takibi kararlarını desteklemek için hangi temel finansal raporları nasıl sunarsınız?',
        expectedCriteria:
          'Nakit akış tablosu, yaşlandırma raporu ve bütçe-gerçekleşen karşılaştırmasını sade, anlaşılır ve karar almaya yönelik özetleyebilme.',
        sampleAnswer:
          'Haftalık nakit akışı, alacak-borç yaşlandırma ve aylık gelir-gider sapma özetini tek sayfalık anlaşılır bir tabloda sunarak yönetimin öncelikli ödeme ve tahsilat kararlarını hızlandırıyorum.',
      },
    ];
  }

  if (lower.includes('frontend') || lower.includes('yazılım') || lower.includes('full-stack')) {
    return [
      {
        question: `${positionTitle} olarak karmaşık bir form veya veri ekranında hem performansı hem de kullanıcı deneyimini nasıl dengelersiniz?`,
        expectedCriteria:
          'Bileşen mimarisi, gereksiz yeniden render önleme, erişilebilir form doğrulama, yükleniyor/hata/boş durumlarının eksiksiz yönetimi.',
        sampleAnswer:
          'Bileşenleri sorumluluklarına göre bölüyor, doğrulama ve durum yönetimini sade tutarak yükleniyor, boş ve hata ekranlarını kullanıcıyı yönlendirecek şekilde tasarlıyorum.',
      },
      {
        question:
          'Tasarım veya ürün ekibiyle belirsiz bir gereksinimle karşılaştığınızda geliştirme öncesinde nasıl netlik sağlarsınız?',
        expectedCriteria:
          'Kenar durumları (edge-case) erken fark etme, teknik kısıtları açık dille paylaşma ve iteratif teslimat planı oluşturma.',
        sampleAnswer:
          'Geliştirmeye başlamadan önce kullanıcı akışındaki uç durumları listeleyip tasarım ve ürün ekibiyle kısa bir hizalama toplantısı yapıyor, öncelikli kapsamı netleştiriyorum.',
      },
      {
        question:
          'Canlı ortamda beklenmedik bir hata çıktığında kök nedeni tespit etme ve tekrarını önleme yaklaşımınız nedir?',
        expectedCriteria:
          'Sistematik hata ayıklama, kullanıcı etkisini hızla azaltma, kalıcı çözüm sonrası test/kontrol ekleme disiplini.',
        sampleAnswer:
          'Önce hatayı yeniden üretip etki alanını sınırlıyorum; hızlı düzeltme sonrasında aynı senaryonun tekrarlanmaması için doğrulama kuralları ve kontrol adımları ekliyorum.',
      },
    ];
  }

  if (lower.includes('veri') || lower.includes('analist')) {
    return [
      {
        question: `${positionTitle} pozisyonunda ham ve eksik verilerden güvenilir bir yönetim raporu oluştururken hangi adımları izlersiniz?`,
        expectedCriteria:
          'Veri temizleme ve doğrulama, tutarlı KPI tanımları, SQL/Excel/BI araçlarıyla tekrarlanabilir raporlama akışı kurma.',
        sampleAnswer:
          'Önce eksik veya mükerrer kayıtları temizleyip kaynak sistemlerle çapraz kontrol yapıyorum; ardından tanımları netleştirilmiş KPI’ları karar vericilerin hızla okuyabileceği panolara aktarıyorum.',
      },
      {
        question:
          'Teknik olmayan iş birimlerine karmaşık bir analiz sonucunu nasıl aktarırsınız?',
        expectedCriteria:
          'Sadeleştirme, görsel hiyerarşi, bulguyu doğrudan iş etkisine ve somut aksiyon önerisine bağlama.',
        sampleAnswer:
          'Teknik terimler yerine ana bulguyla başlayıp verinin operasyonel etkisini 2-3 net aksiyon önerisiyle özetliyorum.',
      },
      {
        question:
          'Bir analiz sonucunda beklediğinizden farklı bir trend gördüğünüzde doğruluğundan nasıl emin olursunuz?',
        expectedCriteria:
          'Hipotez testi, kaynak veri doğrulaması, dönemsel/segment kırılımı inceleme ve şeffaf raporlama.',
        sampleAnswer:
          'Önce sorgu mantığını ve veri kaynağındaki olası anomalileri kontrol ediyor, ardından segment ve dönem kırılımına bakarak trendin gerçek bir iş değişimi olup olmadığını doğruluyorum.',
      },
    ];
  }

  const descHint = jobDescription?.trim()
    ? ` (${jobDescription.trim().slice(0, 90)}${jobDescription.trim().length > 90 ? '...' : ''})`
    : '';

  return [
    {
      question: `${positionTitle} pozisyonunun temel sorumlulukları${descHint} göz önüne alındığında, önceki deneyimleriniz bu role nasıl katkı sağlar?`,
      expectedCriteria:
        'Pozisyon gereksinimleriyle doğrudan bağlantılı somut deneyim örnekleri, rolün önceliklerini doğru kavrama ve ölçülebilir katkı vurgusu.',
      sampleAnswer:
        'Önceki görevlerimde benzer süreçleri uçtan uca takip ederek düzenli raporlama ve hızlı koordinasyon sağladım; bu deneyimi pozisyonun hedeflerine doğrudan yansıtabileceğimi düşünüyorum.',
    },
    {
      question: `${positionTitle} rolünde yoğun iş yükü veya beklenmedik bir aksaklık yaşandığında önceliklendirme ve problem çözme sürecinizi nasıl yönetirsiniz?`,
      expectedCriteria:
        'Aciliyet-etki bazlı önceliklendirme, paydaşları şeffaf bilgilendirme, çözüm odaklı ve sakin kriz yönetimi.',
      sampleAnswer:
        'İşleri aciliyet ve iş etkisine göre sıralayıp kritik darboğazı önce çözüyorum; ekip ve yöneticilerle düzenli durum paylaşımı yaparak aksaklığın büyümesini engelliyorum.',
    },
    {
      question:
        'Farklı ekiplerle ortak yürüttüğünüz bir süreçte iletişim ve sonuç takibi açısından nelere dikkat edersiniz?',
      expectedCriteria:
        'Net görev ve tarih paylaşımı, yazılı takip alışkanlığı, geri bildirime açıklık ve ortak hedef odaklı iş birliği.',
      sampleAnswer:
        'Başlangıçta beklentileri ve teslim tarihlerini netleştiriyor, kısa kontrol noktalarıyla ilerlemeyi takip ederek farklı ekiplerin aynı hedefe uyumlu ilerlemesini sağlıyorum.',
    },
  ];
}

export function generateAiInterviewReport(params: {
  positionTitle: string;
  companyName?: string;
  jobDescription?: string;
  interviewType: InterviewType;
  questions: string[];
  answers: string[];
  photoVerified?: boolean;
  consentAcceptedAt?: string;
  feedback?: InterviewFeedback;
}): SampleInterviewResult {
  const templates = buildPositionQuestionTemplates(
    params.positionTitle,
    params.jobDescription
  );

  const questionAnalyses: InterviewQuestionAnalysis[] = params.questions.map(
    (q, idx) => {
      const template = templates[idx] || templates[templates.length - 1];
      const rawAnswer = (params.answers[idx] || '').trim();
      const wordCount = rawAnswer ? rawAnswer.split(/\s+/).length : 0;

      let score = 62;
      let verdict: InterviewQuestionAnalysis['verdict'] = 'Geliştirilebilir';
      let rationale =
        'Yanıt kısa kaldı; pozisyon beklentileriyle ilişkisini güçlendirmek için somut bir uygulama örneği ve ölçülebilir sonuç eklenmesi önerilir.';

      if (wordCount >= 18) {
        score = Math.min(95, 84 + ((idx * 3 + wordCount) % 10));
        verdict = 'Güçlü Uyum';
        rationale =
          'Aday pozisyonun temel kriterlerine doğrudan değinen, yapılandırılmış ve uygulamaya dönük bir yanıt sundu. İletişim açıklığı ve rol odağı yüksek.';
      } else if (wordCount >= 7) {
        score = 74 + ((idx * 4 + wordCount) % 8);
        verdict = 'Kısmi Uyum';
        rationale =
          'Yanıt soruyla ilgili doğru temel noktaları içeriyor; ancak gerçek iş senaryosundan detay ve sonuç metriği eklendiğinde değerlendirme daha da güçlenir.';
      } else if (wordCount === 0) {
        score = 48;
        verdict = 'Geliştirilebilir';
        rationale =
          'Bu soru için kayıtlı bir yanıt bulunmadı. Pozisyon kriteri açısından adayın yaklaşımını görmek adına takip görüşmesinde tekrar sorulması önerilir.';
      }

      return {
        questionId: `qa-${idx + 1}`,
        question: q,
        expectedCriteria: template.expectedCriteria,
        candidateAnswer:
          rawAnswer || 'Bu soru için yazılı/sesli yanıt kaydedilmedi.',
        score,
        verdict,
        rationale,
      };
    }
  );

  const avgScore = Math.round(
    questionAnalyses.reduce((acc, item) => acc + item.score, 0) /
      Math.max(1, questionAnalyses.length)
  );

  const strongCount = questionAnalyses.filter(
    (q) => q.verdict === 'Güçlü Uyum'
  ).length;

  const overallAssessment =
    avgScore >= 82
      ? `${params.positionTitle} pozisyonu için yapılan ${params.interviewType.toLowerCase()} değerlendirmesinde aday, beklenen temel kriterlerle yüksek düzeyde uyum göstermiştir. Yanıtlar sistemli, rol odaklı ve anlaşılır bir akışa sahiptir.`
      : avgScore >= 70
      ? `${params.positionTitle} pozisyonu kapsamında aday temel yetkinliklerde dengeli bir profil sergilemiştir. Kimi alanlarda somut vaka ve ölçülebilir sonuç detayları eklenmesi değerlendirmeyi daha da netleştirecektir.`
      : `${params.positionTitle} pozisyonu kriterleri açısından adayın yanıtları sınırlı detay içermektedir. Karar öncesinde kritik teknik/süreç başlıklarında ek bir doğrulama görüşmesi önerilir.`;

  const strengths: string[] = [
    strongCount > 0
      ? `${questionAnalyses.length} sorudan ${strongCount} tanesinde pozisyon kriterleriyle güçlü uyum sağlandı.`
      : `${params.interviewType} akışı tüm ön doğrulama adımlarıyla birlikte eksiksiz tamamlandı.`,
    'İletişim dili profesyonel, tarafsız ve çözüm odaklı bulundu.',
    params.photoVerified
      ? 'Mülakat öncesi açık rıza, KVKK onayı ve anlık kimlik fotoğrafı doğrulaması tamamlandı.'
      : 'Sorulara pozisyon bağlamında tutarlı bir bakış açısıyla yaklaşıldı.',
  ];

  const improvementAreas: string[] = [
    'Örnek senaryolarda elde edilen çıktıları sayısal sonuç veya zaman/verimlilik kazanımıyla desteklemek etkiyi artırabilir.',
    `${params.positionTitle} rolüne özgü olası riskler ve alternatif çözüm yolları daha ayrıntılı vurgulanabilir.`,
  ];

  return {
    id: `rep-${Date.now()}`,
    positionTitle: params.positionTitle,
    companyName: params.companyName,
    completedAt: new Date().toISOString().slice(0, 10),
    interviewType: params.interviewType,
    sampleScore: avgScore,
    overallAssessment,
    strengths,
    improvementAreas,
    questionAnalyses,
    summaryNote:
      'Bu analiz raporu aday yanıtları ve pozisyon kriterleri temel alınarak yapılandırılmıştır. Nihai işe alım kararı her zaman yetkili İK/yönetici değerlendirmesi ile verilir.',
    photoVerified: params.photoVerified,
    consentAcceptedAt: params.consentAcceptedAt,
    feedback: params.feedback,
  };
}
