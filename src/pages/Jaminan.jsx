import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const items = ["Peserta", "Manfaat", "Iuran", "Cara Daftar"];

export default function Jaminan() {
  return (
    <>
      <Navbar />

      <main className="page-shell text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="page-hero max-w-4xl">
            <h1 className="text-3xl font-bold text-slate-900">
              Jaminan Kesehatan
            </h1>
            <p className="mt-4 text-slate-700 leading-7">
              Ketahui hak Anda sebagai peserta dan manfaat yang akan mendampingi
              setiap langkah kesehatan. Dari pendaftaran hingga klaim, kami
              hadir untuk membuat prosesnya lebih mudah.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {items.map((item, i) => (
              <article
                key={i}
                className="page-card transition hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-slate-900">{item}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {item === "Peserta"
                    ? "Detail syarat kepesertaan untuk Anda dan keluarga."
                    : item === "Manfaat"
                      ? "Penjelasan mengenai layanan kesehatan yang tercakup."
                      : item === "Iuran"
                        ? "Ringkasan cara pembayaran dan informasi biaya."
                        : "Panduan langkah demi langkah untuk mendaftar."}
                </p>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
