import React from 'react';
import { Outlet } from 'react-router-dom';
import { Briefcase, Building2, Sparkles, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout, NavItem } from '../../components/layout/DashboardLayout';

export const EmployerShell: React.FC = () => {
  const { state } = useApp();

  const employerJobsCount = state.jobs.filter(
    (j) => j.isOwnedByCurrentEmployer && j.status === 'Yayında'
  ).length;
  const newApplicantsCount = state.candidates.filter(
    (c) => c.applied && c.status === 'Yeni başvuranlar'
  ).length;

  const navItems: NavItem[] = [
    {
      to: '/isveren/sirket-profilim',
      label: 'Şirket Profilim',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      to: '/isveren/ilanlarim',
      label: 'İş İlanlarım',
      icon: <Briefcase className="w-4 h-4" />,
      badgeCount: employerJobsCount,
    },
    {
      to: '/isveren/eslesmelerim',
      label: 'Eşleşmelerim',
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      to: '/isveren/adaylarim',
      label: 'Adaylarım',
      icon: <Users className="w-4 h-4" />,
      badgeCount: newApplicantsCount,
    },
  ];

  return (
    <DashboardLayout
      roleLabel="İşveren Paneli"
      subtitle={state.companyProfile.name || 'Şirket Profili'}
      navItems={navItems}
    >
      <Outlet />
    </DashboardLayout>
  );
};
