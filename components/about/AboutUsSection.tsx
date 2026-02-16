export default function AboutUsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr] items-center">
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Siapa kami</h2>

          <p className="text-sm text-slate-700 leading-relaxed">
            HappyTour berawal dari tim kecil yang membantu keluarga dan rekan
            kerja merencanakan perjalanan di Jawa & Bali.
          </p>

          <p className="text-sm text-slate-700 leading-relaxed">
            Sekarang kami menangani perjalanan dari awal sampai akhir:
            penjemputan, hotel, rute wisata, hingga rekomendasi makanan.
          </p>

          <p className="text-sm text-slate-700 leading-relaxed">
            Prinsip kami sederhana: membuat perjalanan terasa tenang.
          </p>
        </div>

        <div className="h-56 lg:h-64 rounded-3xl bg-slate-200 shadow-sm flex items-center justify-center">
          <span className="text-xs text-slate-500">
            (Ganti dengan foto kantor / destinasi)
          </span>
        </div>
      </div>
    </section>
  );
}
