import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { SaasDashboardShowcase } from "@/components/sections/saas-dashboard-showcase";
import { CriterioSection } from "@/components/sections/criterio";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { VideoAnimationSection } from "@/components/sections/scroll-video";
import { WorkSection } from "@/components/sections/work";
import { ProcessSection } from "@/components/sections/process";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { GrainOverlay } from "@/components/ui/grain-overlay";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  const l = (locale === "en" ? "en" : "es") as "es" | "en";

  return (
    <>
      <Navbar locale={l} />
      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <HeroSection locale={l} />
        <SaasDashboardShowcase locale={l} />
        <CriterioSection locale={l} />
        <CapabilitiesSection locale={l} />
        <VideoAnimationSection locale={l} />
        <WorkSection locale={l} />
        <ProcessSection locale={l} />
        <ContactSection locale={l} />
      </main>
      <Footer locale={l} />
      <GrainOverlay opacity={0.05} />
    </>
  );
}
