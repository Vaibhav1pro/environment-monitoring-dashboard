import { Navigate, Route, Routes } from 'react-router-dom';
import mockData from './data/mockData.json';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import DashboardOverview from './pages/DashboardOverview.jsx';
import DomainsPage from './pages/DomainsPage.jsx';
import NodesPage from './pages/NodesPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import AlertsPage from './pages/AlertsPage.jsx';

export default function App() {
  return (
    <DashboardLayout meta={mockData.meta}>
      <Routes>
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/domains" element={<DomainsPage />} />
        <Route path="/nodes" element={<NodesPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
