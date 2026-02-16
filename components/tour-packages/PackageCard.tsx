import type { TourPackage } from "@/dataa/packages";
import Link from "next/link";

export default function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100">
      {/* Gambar / banner */}
      <div className="relative h-40 bg-slate-200">
        {/* tag theme */}
        <div className="absolute left-3 top-3 rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
          {pkg.tag}
        </div>
        {/* rating */}
        <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-slate-800">
          ⭐ {pkg.rating.toFixed(1)}
        </div>

        {/* placeholder gambar – nanti ganti <Image /> */}
        <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
          Foto {pkg.title}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 px-4 py-4 text-sm">
        <p className="text-xs text-slate-500">{pkg.location}</p>

        <h3 className="text-sm font-semibold text-slate-900 leading-snug">
          {pkg.title}
        </h3>

        <p className="text-xs text-slate-600">
          {pkg.duration} · {pkg.minPeople}
        </p>

        <p className="mt-1 text-sm font-semibold text-indigo-600">
          Mulai dari {pkg.startPrice}{" "}
          <span className="text-xs text-slate-400">/orang</span>
        </p>

        <div className="mt-3 flex justify-end">
          <Link
            href={`/tour-packages/${pkg.id}`}
            className="rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </article>
  );
}
