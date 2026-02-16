"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tour-packages", label: "Paket Tour" },
  { href: "/about-us", label: "About Us" },
  { href: "/testimoni", label: "Testimoni" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_TEXT = encodeURIComponent("Halo kak, saya mau tanya tentang paket tour 🙂");

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const toggleMenu = () => setOpen((o) => !o);
  const closeMenu = () => setOpen(false);

  // Biar ga “nyangkut” kalau pindah route di mobile
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1B194F]/75 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Logo (logo kamu sudah include tulisan, jadi TANPA teks tambahan) */}
          <Link href="/" className="flex items-center">
            <Image
              src="/brand/logoWeb.png"
              alt="HappyTour"
              width={720}
              height={40}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition ${
                  isActive(item.href)
                    ? "text-white font-semibold"
                    : "text-slate-200/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side desktop */}
          <div className="hidden items-center gap-3 text-xs md:flex">
            <a href="tel:081234567890" className="text-slate-200/80 hover:text-white">
              0812-3456-7890
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`}
              target="_blank"
              className="rounded-full bg-emerald-500 px-4 py-2 font-semibold text-white shadow-sm hover:bg-emerald-600"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={toggleMenu}
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* MOBILE OVERLAY + SIDE PANEL */}
      <div
        className={`fixed inset-0 z-30 md:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeMenu} />

        {/* Panel dari kiri */}
        <div
          className={`absolute inset-y-0 left-0 w-72 max-w-[82%]
          bg-[#141243] border-r border-white/10 shadow-2xl
          px-5 py-6
          transform transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]
          ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="mb-5 flex items-center justify-between">
            <Image
              src="/brand/logoWeb.png"
              alt="HappyTour"
              width={140}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <button
              onClick={closeMenu}
              className="rounded-lg border border-white/10 px-2 py-1 text-xs text-slate-200/80 hover:text-white"
            >
              Close
            </button>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`rounded-xl px-3 py-2.5 transition ${
                  isActive(item.href)
                    ? "bg-white/15 font-semibold text-white"
                    : "text-slate-200/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-white/10 pt-4 space-y-2">
            <p className="text-[11px] text-slate-300/70">
              Butuh rekomendasi paket yang cocok?
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`}
              target="_blank"
              className="block w-full rounded-full bg-emerald-500 px-4 py-2.5 text-center text-xs font-semibold text-white hover:bg-emerald-600"
            >
              Konsultasi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
