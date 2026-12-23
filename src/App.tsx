/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PrintCvSheet } from './components/PrintCvSheet';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { downloadResumePdf } from './utils/generateResumePdf';

export default function App() {
  const handleDownloadResume = () => {
    downloadResumePdf();
  };

  return (
    <div className="min-h-screen bg-white text-[#0F1F19]">
      <Navbar />
      <main>
        <HeroSection onDownloadResume={handleDownloadResume} />
        <ServicesSection />
        <PortfolioSection />
        <LeadershipSection />
        <ResumeSection onDownloadResume={handleDownloadResume} />
      </main>
      <ContactSection />
      <PrintCvSheet />
    </div>
  );
}
