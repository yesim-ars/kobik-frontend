# KOBİK — AI Destekli İşe Alım ve Kariyer Karar Destek Platformu (Frontend Prototipi)

**KOBİK**, KOBİ’lerin işe alım süreçlerini verimli şekilde yönetmesini ve iş arayan kişilerin kendilerine en uygun kariyer fırsatlarına ulaşmasını hedefleyen modern, masaüstü öncelikli ve responsive bir **frontend prototipidir**.

> **Önemli Not:** Bu aşamada yalnızca frontend ve kullanıcı arayüzü geliştirilmiştir. Gerçek backend, veritabanı, kimlik doğrulama veya yapay zeka (AI) API bağlantısı bulunmamaktadır. Eşleşme puanları ve mülakat simülasyonları prototip kapsamında örnek verilerle çalışır.

---

## Teknoloji Yığını

- **React 19** + **TypeScript**
- **Vite** (hızlı geliştirme ve derleme ortamı)
- **Tailwind CSS v4** (tasarım token’ları ile tutarlı stil sistemi)
- **React Router DOM** (rol bazlı yönlendirme ve erişim korumaları)
- **Lucide React** (tutarlı ve sade ikon seti)
- **localStorage** (sayfa yenilemelerinde veri kaybını önleyen prototip durum kalıcılığı)

---

## Tasarım Sistemi ve Marka Yapılandırması

- **Marka adı ve slogan:** [src/config/brand.ts](src/config/brand.ts) dosyasından tek noktadan kolayca değiştirilebilir.
- **Merkezi renk paleti:** [src/config/theme.ts](src/config/theme.ts) ve [src/styles/theme.css](src/styles/theme.css) dosyalarında tanımlanmıştır:
  - Marshmallow White (`#FFFDF8`) — Genel sayfa arka planı
  - Galactic Violet (`#6C4AB6`) — Ana butonlar, aktif sekmeler ve temel etkileşimler
  - Bubblegum Pink (`#F4A6C1`) — Vurgular, küçük rozetler ve önemli bildirimler
  - Soft Lavender (`#EEE8FA`) — İkincil kart arka planları ve seçili alanlar
  - Dark Charcoal (`#292633`) — Başlıklar ve ana metinler
  - Muted Gray (`#85818D`) — Açıklamalar ve ikincil metinler
  - White (`#FFFFFF`) — Kartlar ve form alanları
- Tasarımda hiçbir yerde gradient kullanılmamıştır.

---

## Proje Klasör Yapısı

```text
kobik-frontend/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── config/
    │   ├── brand.ts              # Merkezi marka adı, slogan ve prototip bildirimleri
    │   └── theme.ts              # Merkezi renk paleti ve storage anahtarları
    ├── styles/
    │   └── theme.css             # CSS değişkenleri ve Tailwind v4 yapılandırması
    ├── types/
    │   └── index.ts              # Tüm TypeScript veri modelleri
    ├── data/
    │   └── demoData.ts           # Örnek KOBİ, ilan, aday, başvuru ve mülakat verileri
    ├── utils/
    │   └── profileCompletion.ts  # İş arayan profil tamamlanma yüzdesi hesaplayıcı
    ├── context/
    │   └── AppContext.tsx        # Merkezi durum yönetimi, localStorage ve bildirimler
    ├── components/
    │   ├── layout/
    │   │   ├── DashboardLayout.tsx
    │   │   └── RouteGuards.tsx   # Oturum, rol ve şirket tamamlama erişim korumaları
    │   └── ui/                   # Button, Card, Badge, Modal, TagInput, ScoreBar, CvPreviewModal vb.
    └── pages/
        ├── auth/                 # WelcomePage, AuthPage, RoleSelectionPage
        ├── employer/             # EmployerOnboardingPage, CompanyProfilePage, EmployerJobsPage, EmployerMatchesPage, EmployerCandidatesPage
        └── seeker/               # SeekerProfilePage, SeekerJobsPage, SeekerApplicationsPage, SeekerMatchesPage, SeekerInterviewsPage, InterviewSimulationPage
```

---

## Uygulama Akışları ve Özellikler

### 1. Giriş, Kayıt ve Rol Seçimi
- **Karşılama Ekranı (`/`):** Yalnızca **Giriş Yap** ve **Hesap Oluştur** seçenekleri sunar.
- **Ortak Giriş / Kayıt (`/auth`):** Sekmeler arası geçiş, form doğrulama ve hızlı test için "Örnek Bilgilerle Doldur" seçeneği.
- **Rol Seçimi (`/rol-secimi`):** **İşverenim** ve **İş Arayanım** kartları ile net rol ayrımı.

### 2. İşveren Kurulum ve Erişim Kuralı
- **Şirket Bilgilerini Tamamlama (`/isveren/sirket-tamamla`):** İşveren rolü seçildiğinde şirket bilgileri tamamlanmadan işveren panelinin diğer sekmelerine erişim engellenir (`RequireCompletedEmployer` koruması).
- **Kaydet ve Devam Et** sonrası tüm işveren paneli açılır ve bilgiler `localStorage` üzerinde saklanır.

### 3. İşveren Paneli
- **Şirket Profilim:** Şirket bilgilerini ve logosunu görüntüleme/düzenleme.
- **İş İlanlarım:** Yeni ilan oluşturma, düzenleme, silme, yayına alma / yayından kaldırma ve arama/durum filtreleme.
- **Eşleşmelerim:** İlana başvuran ve henüz başvurmamış uygun adaylar, 0–100 eşleşme puanı ve eğitim/deneyim/teknik beceri/yetkinlik kırılımı (Örnek Veri etiketi ile).
- **Adaylarım:** 7 aşamalı durum filtresi (*Yeni başvuranlar, İnceleniyor, Mülakata davet edilenler, Mülakata katılanlar, Değerlendirilenler, Olumlu, Olumsuz*), aday profili ve PDF/DOCX CV yükleme/önizleme.

### 4. İş Arayan Paneli
- **Profilim:** Kişisel bilgiler, fotoğraf, eğitim, iş/staj deneyimleri, projeler, teknik beceriler, yetkinlikler, yabancı diller, sertifikalar, PDF/DOCX CV yükleme ve canlı **Profil Tamamlanma Yüzdesi**.
- **İş İlanları:** Pozisyon, şehir, sektör, deneyim seviyesi ve çalışma şekline göre filtreleme, ilan detayı, başvuru ve isteğe bağlı AI mülakat simülasyonu seçimi.
- **Başvurularım:** 6 başvuru durumuna göre takip, örnek mülakat değerlendirmesi (Güçlü Yönler / Gelişime Açık Alanlar).
- **Eşleşmelerim:** Şirket önerileri, 4 kriterli uyum oranları ve doğrudan başvuru.
- **Bekleyen Mülakat Simülasyonları & Simülasyon Ekranı:** **Canlı konuşma simülasyonu** ve **Süreli yazılı mülakat** arayüzleri (prototip etkileşimleri).

---

## VS Code Üzerinde Yerel Çalıştırma Adımları

1. VS Code içinde **File > Open Folder...** menüsünden bu proje klasörünü (`kobik-frontend`) açın.
2. VS Code terminalini açın (`Ctrl + `` `).
3. Bağımlılıkları kurun (ilk kurulumda):
   ```bash
   npm install
   ```
   *(Windows PowerShell’de script çalıştırma kısıtlaması varsa `npm.cmd install` komutunu kullanabilirsiniz.)*
4. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   *(veya PowerShell kısıtlaması durumunda `npm.cmd run dev`)*
5. Terminalde görünen yerel adresi tarayıcıda açın (varsayılan: `http://localhost:5173`).

### Diğer Komutlar

- **Tip Kontrolü:** `npm run typecheck` (veya `npm.cmd run typecheck`)
- **Üretim Derlemesi:** `npm run build` (veya `npm.cmd run build`)
- **Derlenen Uygulamayı Önizleme:** `npm run preview` (veya `npm.cmd run preview`)
