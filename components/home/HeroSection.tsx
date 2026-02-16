export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-[#1B194F] via-[#3B2D82] to-[#4B7CFD] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-emerald-200">
          Tour Jawa &amp; Bali
        </p>
        <h1 className="mb-3 max-w-2xl text-3xl font-bold md:text-4xl">
          Petualangan Tak Terlupakan{" "}
          <span className="text-amber-300">Menanti Anda</span>
        </h1>
        <p className="mb-6 max-w-xl text-sm text-slate-100/90 md:text-base">
          Jelajahi keindahan Jawa &amp; Bali bersama HappyTour. Pengalaman 10+
          tahun, pelayanan terbaik, kenangan selamanya.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold shadow-md hover:bg-emerald-600"
          >
            Konsultasi via WhatsApp
          </a>
          <a
            href="/tour-packages"
            className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
          >
            Lihat Paket Tour
          </a>
        </div>
      </div>
    </section>
  );
}
