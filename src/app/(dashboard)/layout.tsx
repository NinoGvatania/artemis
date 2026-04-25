import { PromoBanner } from "@/components/layout/PromoBanner";
import { Sidebar } from "@/components/layout/Sidebar";
import { WidgetPreview } from "@/components/layout/WidgetPreview";
import { OnboardingGate } from "@/components/onboarding/OnboardingGate";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // In a real app this comes from session — keep it static for the prototype.
  const userEmail = "demo@athena.ai";

  return (
    <div className="app-shell app-shell--banner">
      <PromoBanner />
      <Sidebar userEmail={userEmail} />
      <main className="main">
        <div className="page">{children}</div>
      </main>
      <WidgetPreview />
      <OnboardingGate />
    </div>
  );
}
