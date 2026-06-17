import ScrollReveal from "./ScrollReveal";

const values = [
  {
    title: "Akuntabilitas",
    detail: "Standar pengelolaan layanan berbasis kepatuhan dan transparansi.",
  },
  {
    title: "Integrasi Data",
    detail:
      "Pemanfaatan data untuk pelayanan peserta yang lebih presisi dan efisien.",
  },
  {
    title: "Kolaborasi Faskes",
    detail:
      "Sinergi nasional dengan fasilitas kesehatan untuk mutu layanan berkelanjutan.",
  },
];

const segments = [
  { label: "PBI", value: 39.2, width: "69%", tone: "bg-emerald-500" },
  { label: "PPU", value: 47.8, width: "85%", tone: "bg-sky-500" },
  { label: "PBPU", value: 56.4, width: "100%", tone: "bg-blue-600" },
  { label: "BP", value: 43.7, width: "77%", tone: "bg-cyan-600" },
];

export default function InfoSection() {
  return (
    <section className="section-shell relative bg-transparent text-slate-900">
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <ScrollReveal className="mb-8 max-w-3xl" delay={40}>
          <p className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
            Institution Highlights
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Fondasi layanan BPJS Kesehatan yang adaptif dan terpercaya
          </h2>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value, index) => (
            <ScrollReveal
              key={value.title}
              delay={120 + index * 70}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {value.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ScrollReveal
            as="article"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            delay={180}
          >
            <h3 className="text-xl font-semibold text-slate-900">
              Layanan Mobile JKN
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Kanal digital utama untuk informasi kepesertaan, status iuran,
              antrean online, dan administrasi peserta secara mandiri.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
              <img
                src="/images/mobile-jkn-user.png"
                alt="Tampilan Mobile JKN"
                className="w-full rounded-lg object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            as="article"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            delay={250}
          >
            <h3 className="text-xl font-semibold text-slate-900">
              Komposisi Peserta
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Distribusi peserta berdasarkan segmen utama sebagai dasar strategi
              penguatan layanan.
            </p>

            <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {segments.map((segment) => (
                <div key={segment.label}>
                  <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>{segment.label}</span>
                    <span>{segment.value.toFixed(1)} Juta</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white">
                    <div
                      className={`h-2.5 rounded-full ${segment.tone}`}
                      style={{ width: segment.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
