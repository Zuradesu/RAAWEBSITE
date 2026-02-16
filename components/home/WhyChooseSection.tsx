// components/home/WhyChooseSection.tsx
type Reason = {
  title: string;
  description: string;
};

const reasons: Reason[] = [
  {
    title: "Keamanan Terjamin",
    description:
      "Tour guide berpengalaman dengan standar keselamatan tinggi di setiap perjalanan.",
  },
  {
    title: "Grup Kecil",
    description:
      "Maksimal 15 orang per grup untuk pengalaman yang lebih personal dan nyaman.",
  },
  {
    title: "Berpengalaman",
    description:
      "Lebih dari 10 tahun melayani ribuan wisatawan domestik & mancanegara.",
  },
  {
    title: "Rating Tinggi",
    description:
      "Rating 4.8/5 dari 1000+ review pelanggan yang puas dengan layanan kami.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            Mengapa Memilih HappyTour?
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Komitmen kami untuk memberikan pengalaman terbaik di setiap
            perjalanan Anda.
          </p>
        </div>

        <div className="grid gap-6 text-sm md:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col items-center rounded-2xl bg-slate-50 px-5 py-6 text-center shadow-sm"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xl">
                🛡️
              </div>
              <p className="mb-1 text-sm font-semibold text-slate-900">
                {reason.title}
              </p>
              <p className="text-xs text-slate-500">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
