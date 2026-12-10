export type UserRole = 'employer' | 'seeker' | null;

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
}

export interface CompanyProfile {
  isCompleted: boolean;
  name: string;
  logoDataUrl?: string;
  sector: string;
  size: string;
  city: string;
  website?: string;
  description: string;
  activityAreas: string[];
}

export type WorkModel = 'Ofis' | 'Hibrit' | 'Uzaktan';
export type JobStatus = 'Yayında' | 'Yayından Kaldırıldı';
export type EducationLevel =
  | 'Lise'
  | 'Ön Lisans'
  | 'Lisans'
  | 'Yüksek Lisans'
  | 'Doktora';

export type ExperienceLevel =
  | 'Yeni Mezun / 0-1 Yıl'
  | '1-3 Yıl'
  | '3-5 Yıl'
  | '5-8 Yıl'
  | '8+ Yıl';

export type InterviewModuleType =
  | 'voice_to_transcript'
  | 'voice_interview'
  | 'video_ai_interview'
  | 'hr_live_interview';

export type InterviewType =
  | 'Sesten transkripte'
  | 'Sözlü mülakat'
  | 'Görüntülü AI mülakatı'
  | 'İK ile canlı mülakat';

export interface JobPosting {
  id: string;
  companyName: string;
  companyLogo?: string;
  sector: string;
  isOwnedByCurrentEmployer: boolean;
  title: string;
  department: string;
  description: string;
  qualifications: string;
  educationLevel: EducationLevel;
  experienceLevel: ExperienceLevel;
  technicalSkills: string[];
  competencies: string[];
  workModel: WorkModel;
  city: string;
  deadline: string; // YYYY-MM-DD
  salaryRange?: string;
  publishedAt: string; // YYYY-MM-DD
  status: JobStatus;
  applicantCount: number;
  hasInterviewSimulation?: boolean;
  defaultInterviewType?: InterviewType;
}

export type CandidateStatus =
  | 'Yeni başvuranlar'
  | 'İnceleniyor'
  | 'Mülakata davet edilenler'
  | 'Mülakata katılanlar'
  | 'Değerlendirilenler'
  | 'Olumlu'
  | 'Olumsuz';

export type ApplicationStatus =
  | 'Başvuru Alındı'
  | 'İnceleniyor'
  | 'Mülakat Bekleniyor'
  | 'Değerlendirildi'
  | 'Olumlu'
  | 'Olumsuz';

export interface MatchBreakdown {
  overall: number; // 0-100
  education: number; // 0-100
  experience: number; // 0-100
  technicalSkills: number; // 0-100
  competencies: number; // 0-100
  summary: string;
}

export interface UploadedFile {
  name: string;
  sizeLabel: string;
  type: 'pdf' | 'docx';
  uploadedAt: string;
  previewText?: string;
}

export interface InterviewQuestionAnalysis {
  questionId: string;
  question: string;
  expectedCriteria: string;
  candidateAnswer: string;
  score: number; // 0 - 100
  verdict: 'Güçlü Uyum' | 'Kısmi Uyum' | 'Geliştirilebilir';
  rationale: string;
}

export interface InterviewFeedback {
  rating: number; // 0 if skipped, 1-5 otherwise
  tags: string[];
  comment?: string;
  skipped: boolean;
  submittedAt: string;
}

export interface SampleInterviewResult {
  id?: string;
  positionTitle: string;
  companyName?: string;
  completedAt: string;
  interviewType: InterviewType;
  sampleScore: number;
  overallAssessment: string;
  strengths: string[];
  improvementAreas: string[];
  questionAnalyses: InterviewQuestionAnalysis[];
  summaryNote: string;
  photoVerified?: boolean;
  consentAcceptedAt?: string;
  feedback?: InterviewFeedback;
}

export interface CandidateRecord {
  id: string;
  fullName: string;
  avatarInitials: string;
  avatarUrl?: string;
  email: string;
  phone: string;
  city: string;
  targetJobId: string;
  targetJobTitle: string;
  applied: boolean; // true: ilana başvuran, false: henüz başvurmamış uygun aday
  appliedAt?: string;
  status: CandidateStatus;
  educationSummary: string;
  experienceSummary: string;
  technicalSkills: string[];
  competencies: string[];
  match: MatchBreakdown;
  cvFile: UploadedFile;
  interviewResult?: SampleInterviewResult;
  hrInterviewRequested?: boolean;
  hrInterviewId?: string;
  notes?: string;
  isDemoData: boolean;
}

export interface EducationItem {
  id: string;
  school: string;
  department: string;
  degree: EducationLevel;
  startYear: string;
  endYear: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  description: string;
  technologies: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  level: 'Başlangıç (A1-A2)' | 'Orta (B1-B2)' | 'İleri (C1-C2)' | 'Anadil';
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface SeekerProfile {
  fullName: string;
  photoDataUrl?: string;
  email: string;
  phone: string;
  city: string;
  educations: EducationItem[];
  experiences: ExperienceItem[];
  internships: ExperienceItem[];
  projects: ProjectItem[];
  technicalSkills: string[];
  competencies: string[];
  languages: LanguageItem[];
  certificates: CertificateItem[];
  cvFile?: UploadedFile;
}

export interface SeekerApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyLogo?: string;
  city: string;
  workModel: WorkModel;
  appliedAt: string;
  status: ApplicationStatus;
  interviewResult?: SampleInterviewResult;
  pendingInterviewId?: string;
  isDemoData?: boolean;
}

export interface PendingInterview {
  id: string;
  applicationId?: string;
  candidateId?: string;
  jobId?: string;
  companyName: string;
  jobTitle: string;
  jobDescription?: string;
  moduleType: InterviewModuleType;
  interviewType: InterviewType;
  requestedByEmployer?: boolean;
  hrRepresentative?: string;
  scheduledNote?: string;
  deadline: string; // YYYY-MM-DD
  remainingTimeLabel: string;
  durationMinutes: number;
  questions: string[];
  completed: boolean;
  result?: SampleInterviewResult;
  isDemoData?: boolean;
}

export interface SeekerJobMatch {
  id: string;
  jobId: string;
  companyName: string;
  companyLogo?: string;
  jobTitle: string;
  city: string;
  workModel: WorkModel;
  sector: string;
  match: MatchBreakdown;
  isDemoData: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface AppState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  role: UserRole;
  companyProfile: CompanyProfile;
  jobs: JobPosting[];
  candidates: CandidateRecord[];
  seekerProfile: SeekerProfile;
  applications: SeekerApplication[];
  pendingInterviews: PendingInterview[];
}
