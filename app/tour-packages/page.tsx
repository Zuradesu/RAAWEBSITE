import PackagesHeader from "@/components/tour-packages/PackagesHeader";
import PackagesFilter from "@/components/tour-packages/PackagesFilter";
import PackagesGrid from "@/components/tour-packages/PackagesGrid";

export default function TourPackagesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PackagesHeader />
      <PackagesFilter />
      <PackagesGrid />
    </div>
  );
}
