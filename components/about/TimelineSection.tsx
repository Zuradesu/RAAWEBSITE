export default function TimelineSection() {
  const events = [
    {
      year: "2014",
      title: "Mulai mengatur perjalanan kecil",
      text: "Trip keluarga & teman ke Bromo, Malang, dan Yogyakarta.",
    },
    {
      year: "2016",
      title: "Fokus Jawa & Bali",
      text: "Mulai mengatur perjalanan untuk grup kantor dan rombongan.",
    },
    {
      year: "2019",
      title: "Standarisasi layanan",
      text: "Menyusun SOP untuk komunikasi, jadwal, dan pemilihan partner lokal.",
    },
    {
      year: "2024",
      title: "5000+ tamu terlayani",
      text: "Tetap personal meskipun jumlah klien terus meningkat.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 lg:py-16">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <h2 className="text-base font-semibold text-slate-900">
          Perjalanan HappyTour
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Beberapa titik penting yang membentuk cara kami bekerja hari ini.
        </p>
      </div>

      {/* Timeline container */}
      <div className="relative mx-auto max-w-3xl">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-px bg-slate-200 md:left-1/2" />

        {/* Events */}
        <div className="space-y-10">
          {events.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={item.year}
                className={`relative flex gap-4 md:gap-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline point */}
                <span className="absolute left-4 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-indigo-500 md:left-1/2" />

                {/* Card */}
                <div
                  className={`ml-10 flex-1 md:ml-0 ${
                    isLeft ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <div className="rounded-2xl bg-white border border-slate-100 px-4 py-3 shadow-sm">
                    <p className="text-xs font-semibold text-indigo-600">
                      {item.year}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
