import { packages } from "@/dataa/packages";
import PackageCard from "./PackageCard";

export default function PackagesGrid() {
  const total = packages.length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <p className="mb-4 text-xs text-slate-500">
        Menampilkan {total} dari {total} paket tour
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p) => (
          <PackageCard key={p.id} pkg={p} />
        ))}
      </div>
    </div>
  );
}
