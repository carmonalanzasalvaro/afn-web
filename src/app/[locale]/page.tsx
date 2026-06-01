import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { ManifestoSection } from "@/components/sections/manifesto";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { VideoAnimationSection } from "@/components/sections/scroll-video";
import { WorkSection } from "@/components/sections/work";
import { ProcessSection } from "@/components/sections/process";
import { PhotographySection } from "@/components/sections/photography";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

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
        <ManifestoSection locale={l} />
        <CapabilitiesSection locale={l} />
        <VideoAnimationSection locale={l} />
        <WorkSection locale={l} />
        <ProcessSection locale={l} />
        <PhotographySection locale={l} />
        <ContactSection locale={l} />
      </main>
      <Footer locale={l} />
    </>
  );
}
