import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import {
  RequireAuth,
  RequireCompletedEmployer,
  RequireEmployerOnboarding,
  RequireSeekerRole,
} from './components/layout/RouteGuards';

import { WelcomePage } from './pages/auth/WelcomePage';
import { AuthPage } from './pages/auth/AuthPage';
import { RoleSelectionPage } from './pages/auth/RoleSelectionPage';

import { EmployerOnboardingPage } from './pages/employer/EmployerOnboardingPage';
import { EmployerShell } from './pages/employer/EmployerShell';
import { CompanyProfilePage } from './pages/employer/CompanyProfilePage';
import { EmployerJobsPage } from './pages/employer/EmployerJobsPage';
import { EmployerMatchesPage } from './pages/employer/EmployerMatchesPage';
import { EmployerCandidatesPage } from './pages/employer/EmployerCandidatesPage';

import { SeekerShell } from './pages/seeker/SeekerShell';
import { SeekerProfilePage } from './pages/seeker/SeekerProfilePage';
import { SeekerJobsPage } from './pages/seeker/SeekerJobsPage';
import { SeekerApplicationsPage } from './pages/seeker/SeekerApplicationsPage';
import { SeekerMatchesPage } from './pages/seeker/SeekerMatchesPage';
import { SeekerInterviewsPage } from './pages/seeker/SeekerInterviewsPage';
import { InterviewSimulationPage } from './pages/seeker/InterviewSimulationPage';
import { VoiceToTranscriptPage } from './pages/seeker/VoiceToTranscriptPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Welcome & Unified Auth */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/auth" element={<AuthPage />} />

          {/* Role Selection (Requires Auth) */}
          <Route element={<RequireAuth />}>
            <Route path="/rol-secimi" element={<RoleSelectionPage />} />
          </Route>

          {/* Employer Onboarding (Blocked once completed; required before accessing panel) */}
          <Route element={<RequireEmployerOnboarding />}>
            <Route
              path="/isveren/sirket-tamamla"
              element={<EmployerOnboardingPage />}
            />
          </Route>

          {/* Employer Panel (Strictly guarded until company profile is completed) */}
          <Route element={<RequireCompletedEmployer />}>
            <Route path="/isveren" element={<EmployerShell />}>
              <Route
                index
                element={<Navigate to="/isveren/sirket-profilim" replace />}
              />
              <Route
                path="sirket-profilim"
                element={<CompanyProfilePage />}
              />
              <Route path="ilanlarim" element={<EmployerJobsPage />} />
              <Route path="eslesmelerim" element={<EmployerMatchesPage />} />
              <Route path="adaylarim" element={<EmployerCandidatesPage />} />
            </Route>
          </Route>

          {/* Job Seeker Panel */}
          <Route element={<RequireSeekerRole />}>
            <Route path="/is-arayan" element={<SeekerShell />}>
              <Route
                index
                element={<Navigate to="/is-arayan/profilim" replace />}
              />
              <Route path="profilim" element={<SeekerProfilePage />} />
              <Route path="ilanlar" element={<SeekerJobsPage />} />
              <Route
                path="basvurularim"
                element={<SeekerApplicationsPage />}
              />
              <Route path="eslesmelerim" element={<SeekerMatchesPage />} />
              <Route path="mulakatlar" element={<SeekerInterviewsPage />} />
              <Route
                path="sesten-transkripte"
                element={<VoiceToTranscriptPage />}
              />
              <Route
                path="mulakat-baslat/:mode"
                element={<InterviewSimulationPage />}
              />
              <Route
                path="mulakat-simulasyonu/:id"
                element={<InterviewSimulationPage />}
              />
            </Route>
          </Route>

          {/* Safe fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
