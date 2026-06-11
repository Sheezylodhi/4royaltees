"use client";
import React from 'react';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import FeaturedCollections from '@/components/FeaturedCollections';
import CustomStudio from '@/components/CustomStudio';
import CustomerRoyals from '@/components/CustomerRoyals';
import PremiumQuality from '@/components/PremiumQuality';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: '#fdfaf5' }}>
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturedCollections />
      <CustomStudio />
      <CustomerRoyals />
      <PremiumQuality />
      <Newsletter />
      <Footer />
    </main>
  );
}