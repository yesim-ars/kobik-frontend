import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

/**
 * Oturum açmamış kullanıcıları giriş ekranına yönlendirir.
 */
export const RequireAuth: React.FC = () => {
  const { state } = useApp();
  if (!state.isAuthenticated) {
    return <Navigate to="/auth?mode=login" replace />;
  }
  return <Outlet />;
};

/**
 * İşveren paneline erişim kontrolü:
 * 1) Kullanıcı giriş yapmış ve İşveren rolünde olmalıdır.
 * 2) Şirket bilgileri tamamlanmadıysa panelin hiçbir alt sekmesine erişim verilmez;
 *    zorunlu olarak Şirket Bilgilerini Tamamlama ekranına yönlendirilir.
 */
export const RequireCompletedEmployer: React.FC = () => {
  const { state } = useApp();
  if (!state.isAuthenticated) {
    return <Navigate to="/auth?mode=login" replace />;
  }
  if (state.role !== 'employer') {
    return <Navigate to="/rol-secimi" replace />;
  }
  if (!state.companyProfile.isCompleted) {
    return <Navigate to="/isveren/sirket-tamamla" replace />;
  }
  return <Outlet />;
};

/**
 * Şirket Bilgilerini Tamamlama ekranı koruması:
 * Şirket bilgileri zaten tamamlandıysa doğrudan işveren paneline yönlendirir.
 */
export const RequireEmployerOnboarding: React.FC = () => {
  const { state } = useApp();
  if (!state.isAuthenticated) {
    return <Navigate to="/auth?mode=login" replace />;
  }
  if (state.role !== 'employer') {
    return <Navigate to="/rol-secimi" replace />;
  }
  if (state.companyProfile.isCompleted) {
    return <Navigate to="/isveren/sirket-profilim" replace />;
  }
  return <Outlet />;
};

/**
 * İş Arayan paneli koruması.
 */
export const RequireSeekerRole: React.FC = () => {
  const { state } = useApp();
  if (!state.isAuthenticated) {
    return <Navigate to="/auth?mode=login" replace />;
  }
  if (state.role !== 'seeker') {
    return <Navigate to="/rol-secimi" replace />;
  }
  return <Outlet />;
};
