import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Jaminan from "./pages/Jaminan";
import Layanan from "./pages/Layanan";
import News from "./pages/News";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tentang" element={<About />} />
        <Route path="/jaminan" element={<Jaminan />} />
        <Route path="/layanan" element={<Layanan />} />
        <Route path="/berita" element={<News />} />
        <Route path="/kontak" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
