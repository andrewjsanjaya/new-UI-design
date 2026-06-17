import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function News() {
  const newsItems = [
    {
      title: "Program Sehat Digital 2026",
      summary:
        "BPJS memperkuat layanan digital untuk memudahkan akses peserta di seluruh Indonesia.",
    },
    {
      title: "Panduan Cek Iuran Cepat",
      summary:
        "Ikuti langkah sederhana untuk mengetahui status iuran Anda dalam hitungan detik.",
    },
    {
      title: "Update Fasilitas Mitra BPJS",
      summary:
        "Cari tahu fasilitas kesehatan terbaru yang terhubung dengan BPJS Kesehatan.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="page-shell text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="page-hero max-w-4xl">
            <h1 className="text-3xl font-bold text-slate-900">
              Berita & Informasi
            </h1>
            <p className="mt-4 text-slate-700 leading-7">
              Ikuti perkembangan terbaru, pengumuman resmi, dan tips layanan
              kesehatan yang berguna untuk Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="page-card transition hover:-translate-y-1"
              >
                <div className="h-48 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),rgba(15,23,42,0.08))]" />
                <div className="p-6">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
