import React from 'react';
import { Outlet } from 'react-router-dom';
import {
  Briefcase,
  ClipboardList,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout, NavItem } from '../../components/layout/DashboardLayout';

export const SeekerShell: React.FC = () => {
  const { state } = useApp();

  const pendingInterviewsCount = state.pendingInterviews.filter(
    (i) => !i.completed
  ).length;

  const navItems: NavItem[] = [
    {
      to: '/is-arayan/profilim',
      label: 'Profilim',
      icon: <User className="w-4 h-4" />,
    },
    {
      to: '/is-arayan/ilanlar',
      label: 'İş İlanları',
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      to: '/is-arayan/basvurularim',
      label: 'Başvurularım',
      icon: <ClipboardList className="w-4 h-4" />,
      badgeCount: state.applications.length,
    },
    {
      to: '/is-arayan/eslesmelerim',
      label: 'Eşleşmelerim',
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      to: '/is-arayan/mulakatlar',
      label: 'Bekleyen Mülakatlar',
      icon: <Video className="w-4 h-4" />,
      badgeCount: pendingInterviewsCount,
    },
  ];

  return (
    <DashboardLayout
      roleLabel="İş Arayan Paneli"
      subtitle={state.seekerProfile.fullName || state.user?.fullName}
      navItems={navItems}
    >
      <Outlet />
    </DashboardLayout>
  );
};
