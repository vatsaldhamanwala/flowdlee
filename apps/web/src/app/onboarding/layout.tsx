import { ProtectedRoute } from '@/components/auth/route-guards';

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
