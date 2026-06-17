import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />

      <main className="page-shell text-slate-900">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="page-hero">
            <h1 className="text-3xl font-bold text-slate-900">Kontak</h1>
            <p className="mt-4 text-slate-700 leading-7">
              Butuh bantuan? Kirim pesan ke tim kami, dan kami akan membantu
              Anda menemukan jawaban yang cepat dan jelas.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="page-card">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-700">
                  Email
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  support@bpjskesehatan.go.id
                </p>
              </div>
              <div className="page-card">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-700">
                  Telepon
                </p>
                <p className="mt-2 text-sm text-slate-700">1500 400</p>
              </div>
            </div>

            <form className="mt-10 space-y-4">
              <input
                type="text"
                placeholder="Nama"
                className="w-full rounded-[2rem] border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-slate-50"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-[2rem] border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-slate-50"
              />

              <textarea
                placeholder="Pesan"
                className="w-full rounded-[2rem] border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-slate-50"
                rows={6}
              ></textarea>

              <button className="inline-flex w-full justify-center rounded-full bg-emerald-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-400/20 transition hover:bg-emerald-400">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
