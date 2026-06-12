"use client";

import { Navbar } from "@/components/navbar";
import { HeroSection } from "./sections/hero-section";
import { AboutSection } from "./sections/about-section";
import { DrinkMenu } from "./sections/drink-menu";
import { FoodMenu } from "./sections/food-menu";
import { EventsSection } from "./sections/events-section";
import { GallerySection } from "./sections/gallery-section";
import { ReservationForm } from "./sections/reservation-form";
import { TestimonialsSection } from "./sections/testimonials-section";
import { LocationSection } from "./sections/location-section";
import { Footer } from "./sections/footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DrinkMenu />
      {/* <FoodMenu /> */}
      {/* <EventsSection /> */}
      <GallerySection />
      <ReservationForm />
      <TestimonialsSection />
      <LocationSection />
      <Footer />
    </main>
  );
}
