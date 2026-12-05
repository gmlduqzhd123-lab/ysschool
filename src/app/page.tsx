import type { Metadata } from 'next';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HomeQuickDesk from '@/components/HomeQuickDesk';
import StatsSection from '@/components/StatsSection';
import AboutSection from '@/components/AboutSection';
import FeaturedHighlights from '@/components/FeaturedHighlights';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow">
        <HeroSection />
        <HomeQuickDesk />
        <StatsSection />
        <AboutSection />
        <FeaturedHighlights />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
