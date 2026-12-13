import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { LoadingState } from './components/LoadingState';
import { Navbar } from './components/Navbar';
import { PortfolioProvider } from './hooks/usePortfolioData';
import { HomePage } from './pages/HomePage';



const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const EducationPage = lazy(() =>
  import('./pages/EducationPage').then((m) => ({ default: m.EducationPage }))
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage }))
);
const PublicationsPage = lazy(() =>
  import('./pages/PublicationsPage').then((m) => ({ default: m.PublicationsPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const WorkshopsPage = lazy(() =>
  import('./pages/WorkshopsPage').then((m) => ({ default: m.WorkshopsPage }))
);
const AcademicActivitiesPage = lazy(() =>
  import('./pages/AcademicActivitiesPage').then((m) => ({ default: m.AcademicActivitiesPage }))
);
const MentorshipPage = lazy(() =>
  import('./pages/MentorshipPage').then((m) => ({ default: m.MentorshipPage }))
);
const MembershipsPage = lazy(() =>
  import('./pages/MembershipsPage').then((m) => ({ default: m.MembershipsPage }))
);
const ReviewerPage = lazy(() =>
  import('./pages/ReviewerPage').then((m) => ({ default: m.ReviewerPage }))
);
const FundedProjectsPage = lazy(() =>
  import('./pages/FundedProjectsPage').then((m) => ({ default: m.FundedProjectsPage }))
);
const ResponsibilitiesPage = lazy(() =>
  import('./pages/ResponsibilitiesPage').then((m) => ({ default: m.ResponsibilitiesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AdminDashboard = lazy(() =>
  import('./admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 120);
        return () => window.clearTimeout(timer);
      }
      return undefined;
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdminRoute) {
    return (
      <Suspense fallback={<LoadingState label="Loading Admin Workspace..." />}>
        <Routes>
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-text">
      <IntroVideoOverlay />
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<LoadingState label="Loading Archive Section..." />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/publications" element={<PublicationsPage initialCategory="all" />} />
            <Route
              path="/publications/journals"
              element={<PublicationsPage initialCategory="journal" />}
            />
            <Route
              path="/publications/international-conferences"
              element={<PublicationsPage initialCategory="international-conference" />}
            />
            <Route
              path="/publications/national-conferences"
              element={<PublicationsPage initialCategory="national-conference" />}
            />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/academic-activities" element={<AcademicActivitiesPage />} />
            <Route path="/mentorship" element={<MentorshipPage />} />
            <Route path="/memberships" element={<MembershipsPage />} />
            <Route path="/reviewer" element={<ReviewerPage />} />
            <Route path="/funded-projects" element={<FundedProjectsPage />} />
            <Route path="/responsibilities" element={<ResponsibilitiesPage />} />
            <Route path="/research-profiles" element={<Navigate to="/#research-profiles" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PortfolioProvider>
        <AppShell />
      </PortfolioProvider>
    </BrowserRouter>
  );
}

export default App;
