// components/home/PopularPackagesSection.tsx
type PopularPackage = {
  id: string;
  tag: string;
  rating: number;
  title: string;
  location: string;
  duration: string;
  minPeople: string;
  startPrice: string;
};

const popularPackages: PopularPackage[] = [
  {
    id: "bromo-ijen-3d2n",
    tag: "Adventure",
    rating: 4.9,
    title: "Bromo Sunrise & Ijen Blue Fire 3D2N",
    location: "Bromo · Ijen",
    duration: "3 hari 2 malam",
    minPeople: "Min 2 orang",
    startPrice: "Rp 1.250.000",
  },
  {
    id: "yogya-heritage-2d1n",
    tag: "Culture",
    rating: 4.8,
    title: "Yogyakarta Heritage & Culture Tour 2D1N",
    location: "Yogyakarta",
    duration: "2 hari 1 malam",
    minPeople: "Min 4 orang",
    startPrice: "Rp 850.000",
  },
  {
    id: "bali-highlights-4d3n",
    tag: "Beach",
    rating: 4.9,
    title: "Bali Highlights 4D3N",
    location: "Bali",
    duration: "4 hari 3 malam",
    minPeople: "Min 2 orang",
    startPrice: "Rp 2.100.000",
  },
];

export default function PopularPackagesSection() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            Paket Terlaris
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Pilihan favorit pelanggan dengan rating tertinggi
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {popularPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              {/* placeholder gambar */}
              <div className="relative h-40 bg-slate-200">
                <div className="absolute left-3 top-3 rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
                  {pkg.tag}
                </div>
                <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-slate-800">
                  ⭐ {pkg.rating.toFixed(1)}
                </div>
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                  Foto paket
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2 px-4 py-4 text-sm">
                <div className="text-xs text-slate-500">{pkg.location}</div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {pkg.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {pkg.duration} · {pkg.minPeople}
                </p>
                <p className="mt-1 text-sm font-semibold text-indigo-600">
                  Mulai dari {pkg.startPrice} <span className="text-xs">/orang</span>
                </p>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 rounded-full bg-indigo-500 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-600">
                    Lihat Detail
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="/tour-packages"
            className="rounded-full border border-slate-300 bg-white px-6 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600"
          >
            Lihat Semua Paket
          </a>
        </div>
      </div>
    </section>
  );
}
