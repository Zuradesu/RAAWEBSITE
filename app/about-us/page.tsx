import HeroAbout from "@/components/about/HeroAbout";
import StatsStrip from "@/components/about/StatsStrip";
import AboutUsSection from "@/components/about/AboutUsSection";
import ValuesSection from "@/components/about/ValuesSection";
import TimelineSection from "@/components/about/TimelineSection";
import CtaAbout from "@/components/about/CtaAbout";

export default function AboutPage() {
  return (
    <main className="bg-slate-50">
      <HeroAbout />
      <StatsStrip />
      <AboutUsSection />
      <ValuesSection />
      <TimelineSection />
      <CtaAbout />
    </main>
  );
}
