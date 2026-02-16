export default function CtaAbout() {
  return (
    <section className="bg-gradient-to-r from-[#1B194F] to-[#3B2E98] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <div>
          <h2 className="text-base font-semibold">
            Ingin mendiskusikan rencana perjalanan?
          </h2>
          <p className="mt-2 text-xs text-white/80 max-w-md">
            Kirimkan tanggal & kota tujuan, biar tim kami bantu susun itinerary yang nyaman & masuk akal.
          </p>
        </div>

        <a
          href="https://wa.me/6281234567890?text=Halo%20HappyTour,%20saya%20ingin%20diskusi%20rencana%20perjalanan."
          target="_blank"
          className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold hover:bg-emerald-600"
        >
          Konsultasi via WhatsApp
        </a>
      </div>
    </section>
  );
}
