import ScrollReveal from "./ScrollReveal";

const miniStats = [
  { label: "Peserta Aktif", value: "270+ Juta" },
  { label: "Mitra Faskes", value: "23.000+" },
  { label: "Kantor Cabang", value: "500+" },
];

export default function Hero() {
  return (
    <section className="section-shell relative overflow-hidden bg-transparent text-slate-900">
      <div className="pointer-events-none absolute -left-20 top-4 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-8 lg:pb-20 lg:pt-10">
        <ScrollReveal
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.09)]"
          delay={40}
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                BPJS Kesehatan
              </p>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.3rem]">
                Layanan JKN modern,
                <span className="block bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
                  cepat, dan terintegrasi.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                Satu ekosistem untuk akses layanan peserta, manajemen iuran, dan
                informasi kesehatan yang lebih jelas untuk seluruh masyarakat.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button className="rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:opacity-90">
                  Mulai Layanan
                </button>
                <button className="rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50">
                  Pelajari Program
                </button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {miniStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <p className="text-base font-bold text-slate-900">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 sm:p-6 lg:border-l lg:border-t-0">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <img
                  src="/images/layanan-bpjs.png"
                  alt="Layanan BPJS Kesehatan"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>

              <div className="absolute left-6 top-6 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-md">
                <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-700">
                  Akses Layanan
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Terpusat & Mudah
                </p>
              </div>

              <div className="absolute bottom-6 right-6 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-md">
                <p className="text-[11px] uppercase tracking-[0.16em] text-sky-700">
                  Kualitas
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Standar Nasional
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
