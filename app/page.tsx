import Image from "next/image";
import HeroSection from "@/components/home/HeroSection";
import DestinationsSection from "@/components/home/DestinationsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import PopularPackagesSection from "@/components/home/PopularPackagesSection";
import TestimonialsHomeSection from "@/components/home/TestimonialsHomeSection";
import HomeCtaSection from "@/components/home/HomeCtaSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <DestinationsSection />
      <WhyChooseSection />
      <PopularPackagesSection />
      <TestimonialsHomeSection />
      <HomeCtaSection />
      {/* nanti di bawah sini: Destinasi Unggulan, Mengapa Memilih, Paket Terlaris, dll */}
    </div>
  );
}
