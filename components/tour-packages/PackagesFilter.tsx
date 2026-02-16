export default function PackagesFilter() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              placeholder="Cari paket tour atau destinasi..."
              className="w-full rounded-xl border border-slate-300 bg-white px-9 py-3 text-sm shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-300"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="flex items-center gap-1 rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600">
            Semua Destinasi <span>▾</span>
          </button>
          <button className="flex items-center gap-1 rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600">
            Semua Tema <span>▾</span>
          </button>
          <button className="flex items-center gap-1 rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600">
            Semua Budget <span>▾</span>
          </button>
          <button className="px-3 py-2 text-slate-500 hover:text-indigo-600">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
