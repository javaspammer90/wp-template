import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { FeaturesPage } from './pages/public/FeaturesPage';
import { PricingPage } from './pages/public/PricingPage';
import { WPPage } from './pages/public/WPPage';
import { BlogListPage } from './pages/public/BlogListPage';
import { BlogPostPage } from './pages/public/BlogPostPage';

// Dashboard Pages
import { QueuePage } from './pages/dashboard/QueuePage';
import { AnimalsPage, AnimalDetailPage } from './pages/dashboard/AnimalsPage';
import { OwnersPage, OwnerDetailPage } from './pages/dashboard/OwnersPage';
import { MedicalRecordsPage, MedicalRecordDetailPage } from './pages/dashboard/MedicalRecordsPage';
import { PharmacyPage } from './pages/dashboard/PharmacyPage';
import { CashierPage } from './pages/dashboard/CashierPage';
import { SettingsPage } from './pages/dashboard/SettingsPage';
import { UsersPage } from './pages/dashboard/UsersPage';
import { ActivityLogPage } from './pages/dashboard/ActivityLogPage';
import { ProfilePage } from './pages/dashboard/ProfilePage';
import { SubscriptionPage } from './pages/dashboard/SubscriptionPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/:slug" element={<WPPage />} />
          </Route>

          {/* Protected Dashboard/SaaS Routes */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Navigate to="/dashboard/queue" replace />} />
            <Route path="/dashboard/queue" element={<QueuePage />} />
            <Route path="/dashboard/animals" element={<AnimalsPage />} />
            <Route path="/dashboard/animals/:id" element={<AnimalDetailPage />} />
            <Route path="/dashboard/owners" element={<OwnersPage />} />
            <Route path="/dashboard/owners/:id" element={<OwnerDetailPage />} />
            <Route path="/dashboard/medical-records" element={<MedicalRecordsPage />} />
            <Route path="/dashboard/medical-records/:id" element={<MedicalRecordDetailPage />} />
            <Route path="/dashboard/pharmacy" element={<PharmacyPage />} />
            <Route path="/dashboard/cashier" element={<CashierPage />} />
            <Route path="/dashboard/settings" element={<SettingsPage />} />
            <Route path="/dashboard/users" element={<UsersPage />} />
            <Route path="/dashboard/activity-log" element={<ActivityLogPage />} />
            <Route path="/dashboard/profile" element={<ProfilePage />} />
            <Route path="/dashboard/subscription" element={<SubscriptionPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
