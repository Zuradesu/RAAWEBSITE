// components/home/DestinationsSection.tsx
type Destination = {
  name: string;
  description: string;
};

const destinations: Destination[] = [
  { name: "Gunung Bromo", description: "Sunrise spektakuler di kawah aktif." },
  { name: "Kawah Ijen", description: "Blue fire phenomenon yang memukau." },
  { name: "Banyuwangi", description: "Pantai eksotis dan budaya lokal." },
  { name: "Yogyakarta", description: "Kota budaya dengan sejuta kenangan." },
  { name: "Solo", description: "Warisan budaya Jawa yang otentik." },
  { name: "Malang", description: "Kota sejuk dengan wisata serba lengkap." },
  { name: "Surabaya", description: "Kota pelabuhan modern nan historis." },
  { name: "Bali", description: "Pulau dewata dengan pantai indah." },
];

export default function DestinationsSection() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            Destinasi Unggulan
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Jelajahi keindahan alam dan budaya terbaik di Jawa &amp; Bali
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          {destinations.map((dest) => (
            <div
              key={dest.name}
              className="group relative h-32 overflow-hidden rounded-2xl bg-slate-900"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* placeholder gambar – nanti ganti <Image /> */}
              <div className="flex h-full w-full items-center justify-center text-xs text-slate-300/70">
                Foto {dest.name}
              </div>
              <div className="absolute inset-0 flex items-end p-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {dest.name}
                  </p>
                  <p className="text-[11px] text-slate-200">
                    {dest.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
