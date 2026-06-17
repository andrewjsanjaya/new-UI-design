import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-emerald-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-slate-900">
        <Link to="/" className="inline-flex items-center">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-600 p-1.5 shadow-md shadow-emerald-200/60 transition hover:scale-105">
            <img
              src="/images/logo-bpjs-white.png"
              alt="Logo BPJS Kesehatan"
              className="h-full w-full object-contain"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/95 p-1 text-sm font-medium md:flex">
          <Link
            to="/tentang"
            className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Tentang
          </Link>
          <Link
            to="/jaminan"
            className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Jaminan
          </Link>
          <Link
            to="/layanan"
            className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Layanan
          </Link>
          <Link
            to="/berita"
            className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Berita
          </Link>
        </nav>

        <Link
          to="/kontak"
          className="rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-sky-200/50 transition hover:opacity-90"
        >
          Kontak
        </Link>
      </div>

      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 pb-3 md:hidden">
        <Link
          to="/tentang"
          className="shrink-0 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          Tentang
        </Link>
        <Link
          to="/jaminan"
          className="shrink-0 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          Jaminan
        </Link>
        <Link
          to="/layanan"
          className="shrink-0 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          Layanan
        </Link>
        <Link
          to="/berita"
          className="shrink-0 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          Berita
        </Link>
      </div>
    </header>
  );
}
