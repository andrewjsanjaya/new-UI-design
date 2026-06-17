import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="page-shell text-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="page-hero">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Profil Institusi
            </p>
            <h1 className="mt-4 text-3xl font-bold text-slate-900">
              Menjaga Indonesia Lebih Sehat, Satu Layanan Sekaligus
            </h1>
            <p className="mt-6 text-base leading-8 text-slate-700">
              BPJS Kesehatan hadir untuk memudahkan setiap warga dalam
              mendapatkan akses layanan kesehatan berkualitas. Kami percaya
              bahwa kesehatan adalah hak semua orang, dan kami bertekad untuk
              membuat layanan kesehatan menjadi lebih transparan, cepat, dan
              mudah diakses.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Visi: Kesehatan merata untuk semua warga.",
                "Misi: Digitalisasi layanan dan informasi yang mudah dipahami.",
                "Lebih dari sekadar klaim, kami mendukung perjalanan sehat Anda.",
                "Pantauan layanan secara real time untuk setiap peserta.",
              ].map((text) => (
                <p key={text} className="page-card text-sm text-slate-700">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
