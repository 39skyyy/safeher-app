import { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import {
  DEFAULT_CONTACTS,
  DEFAULT_NOTIFICATIONS,
} from './data/safeherData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AnonymousReportPage } from './pages/AnonymousReportPage';
import { DataCenterPage } from './pages/DataCenterPage';
import { HomePage } from './pages/HomePage';
import { LearnHubPage } from './pages/LearnHubPage';
import { ProfilePage } from './pages/ProfilePage';
import { SafetyGuidePage } from './pages/SafetyGuidePage';
import { SafetyMapPage } from './pages/SafetyMapPage';
import { ScenarioPage } from './pages/ScenarioPage';
import type {
  AnonymousReport,
  AppNotification,
  PageId,
  UserSettings,
} from './types';

const DEFAULT_SETTINGS: UserSettings = {
  autoShareLocation: true,
  hotspotAlert: true,
  nearbyReportPush: false,
  contacts: DEFAULT_CONTACTS,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [mapQuery, setMapQuery] = useState('捷運忠孝復興站 → 回家路線');
  const [reports, setReports] = useLocalStorage<AnonymousReport[]>(
    'safeher_anonymous_reports',
    []
  );
  const [completedScenarios, setCompletedScenarios] = useLocalStorage<string[]>(
    'safeher_completed_scenarios',
    []
  );
  const [settings, setSettings] = useLocalStorage<UserSettings>(
    'safeher_user_settings',
    DEFAULT_SETTINGS
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(
    DEFAULT_NOTIFICATIONS
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
  };

  const handleSearchDestination = (query: string) => {
    setMapQuery(query);
  };

  const handleSubmitReport = (report: AnonymousReport) => {
    setReports((prev) => [report, ...prev]);
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setCompletedScenarios((prev) =>
      prev.includes(scenarioId) ? prev : [...prev, scenarioId]
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const completedUnitsCount = Math.min(8, 3 + completedScenarios.length);
  const showSharedHeader =
    currentPage === 'home' || currentPage === 'learn' || currentPage === 'profile';
  const showBottomNav =
    currentPage === 'home' ||
    currentPage === 'map' ||
    currentPage === 'learn' ||
    currentPage === 'profile';

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-surface flex flex-col relative">
      {showSharedHeader && (
        <AppHeader
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onSearchDestination={handleSearchDestination}
        />
      )}
      {currentPage === 'map' && (
        <SafetyMapPage initialQuery={mapQuery} onNavigate={handleNavigate} />
      )}
      {currentPage === 'report' && (
        <AnonymousReportPage
          onNavigate={handleNavigate}
          onSubmitReport={handleSubmitReport}
        />
      )}
      {currentPage === 'scenario' && (
        <ScenarioPage
          completedScenarioIds={completedScenarios}
          onCompleteScenario={handleCompleteScenario}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'guide' && <SafetyGuidePage onNavigate={handleNavigate} />}
      {currentPage === 'data' && <DataCenterPage onNavigate={handleNavigate} />}
      {currentPage === 'learn' && (
        <LearnHubPage
          completedUnits={completedUnitsCount}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          settings={settings}
          reports={reports}
          completedUnits={completedUnitsCount}
          onUpdateSettings={setSettings}
          onNavigate={handleNavigate}
        />
      )}

      {showBottomNav && (
        <BottomNav currentPage={currentPage} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
