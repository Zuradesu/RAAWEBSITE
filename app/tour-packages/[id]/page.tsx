// app/tour-packages/[id]/page.tsx
import React from "react";
import { packages } from "@/dataa/packages";

export function generateStaticParams() {
  return packages.map((p) => ({ id: p.id }));
}

type PageProps = {
  params: Promise<{ id: string }> | { id: string };
};

export default function PackageDetailPage({ params }: PageProps) {
  // Next 16 dev mode bisa ngasih params sebagai Promise
  const resolved = params instanceof Promise ? React.use(params) : params;

  const rawId = resolved.id;
  const id = decodeURIComponent(rawId).replace(/\/+$/, "").toLowerCase();

  const pkg = packages.find((p) => p.id.toLowerCase() === id);

  if (!pkg) {
    return (
      <div className="bg-slate-50 p-10 text-center text-sm text-red-500">
        Paket tidak ditemukan.
      </div>
    );
  }

  const waText = encodeURIComponent(
    `Halo, saya ingin tanya tentang paket ${pkg.title}`
  );

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 lg:py-12">
        <div className="mb-6 text-xs text-slate-400">
          Paket Tour /{" "}
          <span className="text-slate-600 font-medium">{pkg.title}</span>
        </div>

        <div className="space-y-12">
          <section>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                {pkg.tag}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500">
                ⭐
                <span className="font-semibold text-slate-700">
                  {pkg.rating.toFixed(1)}
                </span>
                <span className="text-slate-400">(rating)</span>
              </span>
            </div>

            <h1 className="mb-2 text-2xl font-bold text-slate-900 lg:text-3xl">
              {pkg.title}
            </h1>

            <p className="mb-4 text-sm text-slate-500">
              {pkg.location} · {pkg.duration} · {pkg.minPeople}
            </p>

            <div className="mb-4 flex h-56 w-full items-center justify-center rounded-2xl bg-slate-200 text-sm text-slate-500 lg:h-72">
              Foto {pkg.title}
            </div>

            <p className="text-sm leading-relaxed text-slate-700">
              {pkg.details.shortDescription}
            </p>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="mb-2 text-base font-semibold text-slate-900">
                Fasilitas Termasuk
              </h2>
              <ul className="space-y-1 list-disc pl-5 text-sm text-slate-700">
                {pkg.details.includes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-base font-semibold text-slate-900">
                Tidak Termasuk
              </h2>
              <ul className="space-y-1 list-disc pl-5 text-sm text-slate-700">
                {pkg.details.excludes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-base font-semibold text-slate-900">
              Itinerary Perjalanan
            </h2>
            <div className="space-y-4">
              {pkg.details.itinerary.map((day, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl border border-slate-200 bg-white p-4 pl-6"
                >
                  <span className="absolute left-2 top-5 h-2 w-2 rounded-full bg-indigo-500" />
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">
                    {day.day}
                  </h3>
                  <ul className="space-y-1 list-disc pl-5 text-sm text-slate-700">
                    {day.activities.map((act, j) => (
                      <li key={j}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:[grid-template-columns:2fr_1fr] items-start">
            <div>
              {pkg.details.notes?.length > 0 && (
                <>
                  <h2 className="mb-2 text-base font-semibold text-slate-900">
                    Catatan Penting
                  </h2>
                  <ul className="space-y-1 list-disc pl-5 text-sm text-slate-700">
                    {pkg.details.notes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <aside className="h-fit">
              <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <div>
                  <p className="mb-1 text-xs text-slate-500">Mulai dari</p>
                  <p className="text-xl font-semibold text-indigo-600">
                    {pkg.startPrice}
                    <span className="text-xs font-normal text-slate-400">
                      {" "}
                      / orang
                    </span>
                  </p>
                </div>

                <div className="space-y-1 text-xs text-slate-500">
                  <p>{pkg.duration}</p>
                  <p>{pkg.minPeople}</p>
                  <p>{pkg.location}</p>
                </div>

                <hr className="border-slate-100" />

                <a
                  href={`https://wa.me/6281234567890?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-emerald-500 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-600"
                >
                  Booking / Tanya via WhatsApp
                </a>

                <p className="text-center text-[11px] text-slate-400">
                  Tidak ada biaya tambahan untuk konsultasi. Tim kami siap bantu
                  atur itinerary & budget Anda.
                </p>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </div>
  );
}
