'use client';

import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Warehouses from '@/components/Warehouses';
import Tariffs from '@/components/Tariffs';
import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  useRevealOnScroll();

  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Warehouses />
      <Tariffs />
      <FAQ />
      <ContactForm />
      <Footer />
    </>
  );
}
