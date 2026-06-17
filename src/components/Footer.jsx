export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-lg font-semibold text-white">BPJS Kesehatan</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Badan Penyelenggara Jaminan Sosial Kesehatan yang berkomitmen
            menghadirkan perlindungan kesehatan menyeluruh untuk masyarakat
            Indonesia melalui pelayanan yang andal dan berkesinambungan.
          </p>
        </div>

        <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2 sm:text-right">
          <a href="/tentang" className="transition hover:text-white">
            Tentang Kami
          </a>
          <a href="/jaminan" className="transition hover:text-white">
            Program Jaminan
          </a>
          <a href="/layanan" className="transition hover:text-white">
            Layanan Peserta
          </a>
          <a href="/berita" className="transition hover:text-white">
            Publikasi
          </a>
          <a href="/kontak" className="transition hover:text-white">
            Kontak
          </a>
        </div>
      </div>
      <div className="border-t border-slate-800 px-6 py-4 text-center text-xs text-slate-400">
        © 2026 BPJS Kesehatan. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
