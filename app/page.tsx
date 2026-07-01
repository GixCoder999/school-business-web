import { AboutStats } from "@/components/AboutStats";
import { EventsSection } from "@/components/EventsSection";
import { FloatingActions } from "@/components/FloatingActions";
import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";

export default function Home() {
  return (
    <main className="page-shell">
      <Hero />
      <QuickLinks />
      <AboutStats />
      <EventsSection />
      <FloatingActions />
    </main>
  );
}
