export default function StatsStrip() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mt-6 flex flex-wrap gap-6 border-t border-slate-100 pt-6 text-xs text-slate-600">
          <div>
            <p className="text-lg font-semibold text-slate-900">5000+</p>
            <p>Pelanggan</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">10+ tahun</p>
            <p>Pengalaman</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">50+ destinasi</p>
            <p>Trip terkurasi</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">4.8</p>
            <p>Rata-rata rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
