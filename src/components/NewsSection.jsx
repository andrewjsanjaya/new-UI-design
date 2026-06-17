import ScrollReveal from "./ScrollReveal";

const posts = [
  {
    title: "Peningkatan Kanal Layanan Digital",
    tag: "Update",
    summary:
      "Optimalisasi kanal digital untuk mempercepat proses administrasi peserta dan distribusi informasi publik.",
  },
  {
    title: "Standarisasi Alur Pelayanan Faskes",
    tag: "Kebijakan",
    summary:
      "Pembaruan pedoman alur pelayanan untuk mendorong kualitas layanan yang lebih seragam di mitra fasilitas kesehatan.",
  },
  {
    title: "Kolaborasi Literasi Program JKN",
    tag: "Edukasi",
    summary:
      "Program kolaboratif peningkatan literasi kepesertaan guna memperkuat pemahaman hak dan kewajiban peserta.",
  },
];

export default function NewsSection() {
  return (
    <section className="section-shell relative bg-transparent text-slate-900">
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <ScrollReveal
          className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          delay={40}
        >
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
              Publikasi
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Kabar terbaru seputar pengembangan layanan BPJS Kesehatan
            </h2>
          </div>
          <a
            href="/berita"
            className="text-sm font-semibold text-sky-700 hover:text-sky-800"
          >
            Lihat semua berita
          </a>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <ScrollReveal
              as="article"
              key={post.title}
              delay={120 + index * 80}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-44 bg-gradient-to-br from-emerald-200/70 via-sky-100 to-white" />
              <div className="p-5">
                <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                  {post.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold leading-7 text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {post.summary}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
