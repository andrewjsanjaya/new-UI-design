import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Layanan() {
  const layananData = [
    {
      title: "Cari Kantor",
      detail:
        "Temukan layanan BPJS terdekat dengan informasi jam operasional lengkap.",
    },
    {
      title: "Autodebit",
      detail: "Atur pembayaran iuran otomatis untuk lebih tenang dan teratur.",
    },
    {
      title: "Program Rehab",
      detail:
        "Dapatkan dukungan rehabilitasi kesehatan untuk pemulihan yang lebih baik.",
    },
    {
      title: "Program Pesiar",
      detail:
        "Lihat program layanan tambahan yang membantu kualitas hidup peserta.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="page-shell text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="page-hero max-w-4xl">
            <h1 className="text-3xl font-bold text-slate-900">Layanan</h1>
            <p className="mt-4 text-slate-700 leading-7">
              Jelajahi layanan BPJS yang dirancang untuk mempermudah akses
              kesehatan Anda. Setiap pilihan layanan memberikan dukungan jelas
              untuk keluarga dan komunitas Anda.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {layananData.map((item) => (
              <div
                key={item.title}
                className="page-card text-center transition hover:-translate-y-1"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-slate-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
