"use client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import FeaturedCollections from "@/components/landing/FeaturedCollections";
import TrendingNFTs from "@/components/landing/TrendingNFTs";
import HowItWorks from "@/components/landing/HowItWorks";
import NewsletterSection from "@/components/landing/NewsletterSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeaturedCollections />
        <TrendingNFTs />
        <HowItWorks />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
