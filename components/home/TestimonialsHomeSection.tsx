// components/home/TestimonialsHomeSection.tsx
export default function TestimonialsHomeSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            Kata Mereka
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Testimoni dari pelanggan yang telah merasakan pengalaman bersama kami
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-slate-50 p-6 shadow-sm md:p-8">
          <p className="mb-2 text-xs font-semibold text-amber-500">
            ★★★★★ · Yogyakarta Culture Tour
          </p>
          <p className="mb-4 text-sm text-slate-700">
            &quot;Pelayanan excellent dari awal sampai akhir. Itinerary sangat
            well-planned dan sesuai budget. Pasti akan booking lagi!&quot;
          </p>
          <p className="text-sm font-semibold text-slate-900">Budi Santoso</p>
          <p className="text-xs text-slate-500">Surabaya · November 2023</p>

          <div className="mt-6 text-center text-xs">
            <a
              href="/testimoni"
              className="font-semibold text-indigo-600 hover:underline"
            >
              Lihat Semua Testimoni
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
