/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { TVGuidePage } from "./pages/TVGuidePage";
import { FTVPage } from "./pages/FTVPage";
import { RadioFBiHPage } from "./pages/RadioFBiHPage";
import { RadioProgramPage } from "./pages/RadioProgramPage";
import { RadioContactPage } from "./pages/RadioContactPage";
import { OpceHistorijatPage } from "./pages/OpceHistorijatPage";
import { OpceUpravniOdborPage } from "./pages/OpceUpravniOdborPage";
import { OpceFrekvencijePage } from "./pages/OpceFrekvencijePage";
import { OpceObavijestiPage } from "./pages/OpceObavijestiPage";
import { OpceOpciAktiPage } from "./pages/OpceOpciAktiPage";
import { MarketingPage } from "./pages/MarketingPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
        <Header />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tv-program" element={<TVGuidePage />} />
            <Route path="/ftv" element={<FTVPage />} />
            <Route path="/radio-fbih" element={<RadioFBiHPage />} />
            <Route path="/radio-program" element={<RadioProgramPage />} />
            <Route path="/radio-fbih/kontakt" element={<RadioContactPage />} />
            <Route path="/opce-informacije/historijat" element={<OpceHistorijatPage />} />
            <Route path="/opce-informacije/upravni-odbor" element={<OpceUpravniOdborPage />} />
            <Route path="/opce-informacije/frekvencije" element={<OpceFrekvencijePage />} />
            <Route path="/opce-informacije/obavijesti" element={<OpceObavijestiPage />} />
            <Route path="/opce-informacije/opci-akti" element={<OpceOpciAktiPage />} />
            <Route path="/marketing" element={<MarketingPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
