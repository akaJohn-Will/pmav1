import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useCallback, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageTransition } from './components/PageTransition';
import { ROUTE_TITLES, RoutePath } from './data/usmmaData';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { AdmissionsStepsPage } from './pages/AdmissionsStepsPage';
import { AlumniVisitorsPage } from './pages/AlumniVisitorsPage';
import { AthleticsPage } from './pages/AthleticsPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { HonorBoardPage } from './pages/HonorBoardPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MarinersSportsPage } from './pages/MarinersSportsPage';
import { NewsroomPage } from './pages/NewsroomPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { RegimentalLifePage } from './pages/RegimentalLifePage';
import { RequestInfoPage } from './pages/RequestInfoPage';
import { SeaYearPage } from './pages/SeaYearPage';
import { VesselsPage } from './pages/VesselsPage';
import { WaterfrontPage } from './pages/WaterfrontPage';

const VALID_ROUTES = new Set<RoutePath>(Object.keys(ROUTE_TITLES) as RoutePath[]);

function AppShell() {
  const location = useLocation();
  const routerNavigate = useNavigate();

  const currentPath: RoutePath = VALID_ROUTES.has(location.pathname as RoutePath)
    ? (location.pathname as RoutePath)
    : '/';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = ROUTE_TITLES[currentPath];
  }, [location.pathname, currentPath]);

  const handleNavigate = useCallback(
    (to: RoutePath) => {
      if (location.pathname === to) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      routerNavigate(to);
    },
    [location.pathname, routerNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <AboutPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/leadership"
              element={
                <PageTransition>
                  <LeadershipPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/newsroom"
              element={
                <PageTransition>
                  <NewsroomPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/alumni-visitors"
              element={
                <PageTransition>
                  <AlumniVisitorsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions"
              element={
                <PageTransition>
                  <AdmissionsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions/steps"
              element={
                <PageTransition>
                  <AdmissionsStepsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions/apply"
              element={
                <PageTransition>
                  <RequestInfoPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/academics"
              element={
                <PageTransition>
                  <AcademicsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/academics/programs"
              element={
                <PageTransition>
                  <ProgramsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/regimental-life"
              element={
                <PageTransition>
                  <RegimentalLifePage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/regimental-life/honor-board"
              element={
                <PageTransition>
                  <HonorBoardPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/athletics"
              element={
                <PageTransition>
                  <AthleticsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/athletics/mariners-sports"
              element={
                <PageTransition>
                  <MarinersSportsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/sea-year"
              element={
                <PageTransition>
                  <SeaYearPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/sea-year/vessels"
              element={
                <PageTransition>
                  <VesselsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/waterfront"
              element={
                <PageTransition>
                  <WaterfrontPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/waterfront/fleet"
              element={
                <PageTransition>
                  <FleetPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppShell />
      </HashRouter>
    </MotionConfig>
  );
}
