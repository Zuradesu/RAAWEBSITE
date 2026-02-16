export default function ValuesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
        <div className="max-w-3xl mb-8">
          <h2 className="text-base font-semibold text-slate-900">
            Cara kami bekerja
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Setiap perjalanan dibuat rapi, fleksibel, dan berfokus pada kenyamanan tamu.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          {[
            {
              title: "Komunikasi jelas",
              desc: "Semua detail diberitahukan sejak awal—jadwal, rute, dan fasilitas.",
            },
            {
              title: "Rencana realistis",
              desc: "Tidak terlalu padat. Disesuaikan dengan kondisi nyata di lapangan.",
            },
            {
              title: "Partner terkurasi",
              desc: "Driver, penginapan, dan vendor aktivitas terpercaya.",
            },
            {
              title: "Fleksibel & personal",
              desc: "Penyesuaian untuk keluarga, orang tua, atau grup kantor.",
            },
          ].map((v, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
            >
              <p className="text-xs font-semibold text-indigo-600 mb-1">
                {v.title}
              </p>
              <p className="text-xs text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
