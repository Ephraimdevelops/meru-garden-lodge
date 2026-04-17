import { Hero } from "@/components/home/Hero";
import { WhyMeru } from "@/components/home/WhyMeru";
import { Rooms } from "@/components/home/Rooms";
import { Experiences } from "@/components/home/Experiences";
import { CultureCorner } from "@/components/home/CultureCorner";
import { Facilities } from "@/components/home/Facilities";
import { Location } from "@/components/home/Location";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogSection } from "@/components/home/BlogSection";
import { TrustSection } from "@/components/home/TrustSection";
import { BookNow } from "@/components/home/BookNow";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <Hero />
      <WhyMeru />
      <Rooms />
      <Experiences />
      <CultureCorner />
      <Facilities />
      <Location />
      <Testimonials />
      <BlogSection />
      <TrustSection />
      <BookNow />
      <Footer />
    </main>
  );
}
