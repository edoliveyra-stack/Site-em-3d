/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DesignStorySection } from './components/DesignStorySection';
import { MultiAngleShowroom } from './components/MultiAngleShowroom';
import { InteriorSection } from './components/InteriorSection';
import { EngineeringSection } from './components/EngineeringSection';
import { SpecsSection } from './components/SpecsSection';
import { GallerySection } from './components/GallerySection';
import { ConversionSection } from './components/ConversionSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#b81d24] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <DesignStorySection />
        <MultiAngleShowroom />
        <InteriorSection />
        <EngineeringSection />
        <SpecsSection />
        <GallerySection />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
