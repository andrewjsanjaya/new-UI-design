import ScrollReveal from "./ScrollReveal";

const cards = [
  {
    title: "Registrasi Peserta",
    detail:
      "Pendaftaran peserta dan pembaruan data keluarga melalui alur digital yang ringkas.",
  },
  {
    title: "Pembayaran Iuran",
    detail:
      "Monitoring status iuran, pengingat jatuh tempo, dan opsi pembayaran terintegrasi.",
  },
  {
    title: "Antrean Faskes",
    detail:
      "Akses antrean online dan pemetaan fasilitas kesehatan mitra BPJS secara real-time.",
  },
  {
    title: "Informasi Manfaat",
    detail:
      "Panduan manfaat program dan alur rujukan untuk meningkatkan pemahaman peserta.",
  },
];

export default function QuickAccess() {
  return (
    <section className="section-shell relative bg-transparent text-slate-900">
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <ScrollReveal
          className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          delay={40}
        >
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
              Core Services
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ekosistem layanan utama untuk peserta JKN
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Dirancang untuk pengalaman layanan yang lebih cepat, terarah, dan
            mudah diakses dari perangkat manapun.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              delay={120 + index * 80}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-sky-500 text-xs font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {card.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
