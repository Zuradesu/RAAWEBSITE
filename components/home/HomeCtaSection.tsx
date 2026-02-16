// components/home/HomeCtaSection.tsx
export default function HomeCtaSection() {
  return (
    <section className="bg-gradient-to-br from-[#1B194F] via-[#3B2D82] to-[#4B7CFD] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center md:text-left md:flex md:items-center md:justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">
            Siap Memulai Petualangan?
          </h2>
          <p className="mt-2 text-sm text-slate-100/90 max-w-xl">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran
            terbaik untuk liburan impian Anda.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-3 md:mt-0 md:flex-row md:items-center">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600"
          >
            Konsultasi Gratis
          </a>
          <div className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white">
            0812-3456-7890
          </div>
        </div>
      </div>
    </section>
  );
}
