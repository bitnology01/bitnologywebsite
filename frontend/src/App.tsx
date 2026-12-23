import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Lenis from 'lenis';
import { ThemeProvider } from '@/lib/theme';
import { ToastProvider } from '@/components/ui/Toast';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { CursorBubble } from '@/components/ui/CursorBubble';
import { AdminLogin } from '@/features/admin/AdminLogin';
import { api, getAccessToken } from '@/lib/api';
import { VisitorTracker } from '@/lib/visitorTracker';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const WorkPage = lazy(() => import('@/pages/WorkPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.PrivacyPage }))
);
const CookiesPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.CookiesPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.NotFoundPage }))
);
const AdminDashboard = lazy(() =>
  import('@/features/admin/AdminDashboard').then((m) => ({
    default: m.AdminDashboard,
  }))
);
const VisitorInsightsPage = lazy(() => import('@/pages/VisitorInsightsPage'));

const queryClient = new QueryClient();

function AdminRoute() {
  const [user, setUser] = useState<{
    id: number;
    email: string;
    name: string;
    role: string;
  } | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setChecking(false);
      return;
    }
    api
      .me()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-0)] text-sm font-mono-label text-[var(--text-2)]">
        Verifying session...
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onSuccess={(u) => setUser(u)} />;
  }

  return (
    <Suspense fallback={null}>
      <AdminDashboard user={user} onLogout={() => setUser(null)} />
    </Suspense>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-0)] text-[var(--text-0)]">
      <VisitorTracker />
      <CursorBubble />
      <Navbar />
      <div className="relative z-10 flex-1">{children}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center bg-[var(--bg-0)] text-sm font-mono-label text-[var(--text-2)]">
                  Loading Bitnology...
                </div>
              }
            >
              <Routes>
                <Route
                  path="/"
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <PublicLayout>
                      <ServicesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/work"
                  element={
                    <PublicLayout>
                      <WorkPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/work/:slug"
                  element={
                    <PublicLayout>
                      <WorkPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <PublicLayout>
                      <AboutPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PublicLayout>
                      <ContactPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/privacy"
                  element={
                    <PublicLayout>
                      <PrivacyPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/cookies"
                  element={
                    <PublicLayout>
                      <CookiesPage />
                    </PublicLayout>
                  }
                />
                <Route path="/admin" element={<AdminRoute />} />
                <Route path="/visitor-insights" element={<VisitorInsightsPage />} />
                <Route
                  path="/404"
                  element={
                    <PublicLayout>
                      <NotFoundPage />
                    </PublicLayout>
                  }
                />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
