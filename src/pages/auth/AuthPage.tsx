import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Lock, Mail, User } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/ui/Logo';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  FormField,
  inputBaseClass,
  inputErrorClass,
} from '../../components/ui/FormField';
import { DemoNotice } from '../../components/ui/DemoNotice';

type AuthMode = 'login' | 'register';

export const AuthPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode: AuthMode =
    searchParams.get('mode') === 'register' ? 'register' : 'login';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'register' || paramMode === 'login') {
      setMode(paramMode);
    }
  }, [searchParams]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setErrors({});
    setSearchParams({ mode: next });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'register' && fullName.trim().length < 2) {
      nextErrors.fullName = 'Lütfen adınızı ve soyadınızı girin (en az 2 karakter).';
    }
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Şifre en az 6 karakter olmalıdır.';
    }
    if (mode === 'register' && password !== confirmPassword) {
      nextErrors.confirmPassword = 'Şifreler birbiriyle eşleşmiyor.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      if (mode === 'login') {
        login(email);
      } else {
        register(fullName, email);
      }
      setSubmitting(false);
      navigate('/rol-secimi');
    }, 320);
  };

  const fillDemoCredentials = () => {
    setErrors({});
    if (mode === 'register') {
      setFullName('Deniz Yılmaz');
      setEmail('deniz.yilmaz@kobik-demo.com');
      setPassword('demo1234');
      setConfirmPassword('demo1234');
    } else {
      setEmail('demo@kobik-prototip.com');
      setPassword('demo1234');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col">
      <header className="w-full border-b border-[#E7E2F0] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center">
            <Logo size="md" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#85818D] hover:text-[#6C4AB6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Karşılama Ekranına Dön
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md space-y-4">
          <Card padding="lg" className="space-y-5">
            {/* Segmented switch */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#EEE8FA]">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#6C4AB6] text-white'
                    : 'text-[#6C4AB6] hover:bg-white/60'
                }`}
              >
                Giriş Yap
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#6C4AB6] text-white'
                    : 'text-[#6C4AB6] hover:bg-white/60'
                }`}
              >
                Hesap Oluştur
              </button>
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#292633]">
                {mode === 'login'
                  ? `${BRAND_CONFIG.name} Hesabınıza Giriş Yapın`
                  : `Yeni ${BRAND_CONFIG.name} Hesabı Oluşturun`}
              </h1>
              <p className="text-xs text-[#85818D] mt-1">
                {mode === 'login'
                  ? 'Giriş sonrasında işveren veya iş arayan rolünüzü seçebilirsiniz.'
                  : 'Tek hesap ile rolünüzü seçerek KOBİK prototipini deneyimleyin.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {mode === 'register' && (
                <FormField
                  label="Ad Soyad"
                  htmlFor="auth-fullname"
                  required
                  error={errors.fullName}
                >
                  <div className="relative">
                    <User className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Örn. Ayşe Yılmaz"
                      className={`${
                        errors.fullName ? inputErrorClass : inputBaseClass
                      } pl-10`}
                    />
                  </div>
                </FormField>
              )}

              <FormField
                label="E-posta Adresi"
                htmlFor="auth-email"
                required
                error={errors.email}
              >
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@sirketiniz.com"
                    className={`${
                      errors.email ? inputErrorClass : inputBaseClass
                    } pl-10`}
                  />
                </div>
              </FormField>

              <FormField
                label="Şifre"
                htmlFor="auth-password"
                required
                error={errors.password}
              >
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="En az 6 karakter"
                    className={`${
                      errors.password ? inputErrorClass : inputBaseClass
                    } pl-10`}
                  />
                </div>
              </FormField>

              {mode === 'register' && (
                <FormField
                  label="Şifre Tekrar"
                  htmlFor="auth-confirm"
                  required
                  error={errors.confirmPassword}
                >
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#85818D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Şifrenizi tekrar girin"
                      className={`${
                        errors.confirmPassword ? inputErrorClass : inputBaseClass
                      } pl-10`}
                    />
                  </div>
                </FormField>
              )}

              <div className="pt-1 space-y-2.5">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={submitting}
                >
                  {mode === 'login' ? 'Giriş Yap ve Devam Et' : 'Hesap Oluştur ve Devam Et'}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={fillDemoCredentials}
                >
                  Örnek Bilgilerle Doldur
                </Button>
              </div>
            </form>
          </Card>

          <DemoNotice
            compact
            title="Prototip Kimlik Doğrulama"
            message="Bu aşamada gerçek sunucu doğrulaması bulunmamaktadır. Geçerli formatta herhangi bir e-posta ve en az 6 karakterli şifre ile giriş yapabilirsiniz."
          />
        </div>
      </main>
    </div>
  );
};
