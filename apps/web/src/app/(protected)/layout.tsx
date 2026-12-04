import { ProtectedRoute, RequireOnboardingComplete } from '@/components/auth/route-guards';
import DashboardLayout from '@/components/layouts/dashboard-layout';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <RequireOnboardingComplete>
        <DashboardLayout>{children}</DashboardLayout>
      </RequireOnboardingComplete>
    </ProtectedRoute>
  );
}
