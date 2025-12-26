import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './core/layout/DashboardLayout';
import { GovernanceDashboard } from './modules/governance/pages/GovernanceDashboard';
import { GeneralConfiguration } from './modules/governance/pages/GeneralConfiguration';
import { MembersBeneficiariesDashboard } from './modules/beneficiaries/pages/MembersBeneficiariesDashboard';
import { MemberProfile } from './modules/beneficiaries/pages/MemberProfile';
import { BusinessPartners } from './modules/stakeholders/pages/BusinessPartners';
import { FinanceDashboard } from './modules/finance/pages/FinanceDashboard';
import { LoginPage } from './core/pages/LoginPage';
import { OverviewDashboard } from './core/pages/OverviewDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="overview" element={<OverviewDashboard />} />
          <Route path="governance" element={<GovernanceDashboard />} />
          <Route path="settings" element={<GeneralConfiguration />} />
          
          {/* Modulo Socios */}
          <Route path="members">
            <Route index element={<MembersBeneficiariesDashboard />} />
            <Route path=":id" element={<MemberProfile />} />
          </Route>

          {/* Asociados de Negocio */}
          <Route path="stakeholders" element={<BusinessPartners />} />

          <Route path="finance" element={<FinanceDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
