"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";
import type { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Alexandra Chen",
    role: "Food Critic, NY Times",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
    rating: 5,
    text: "The Crown is not just a pub — it&apos;s an experience. The mixologists are true artists, and every cocktail tells a story. The atmosphere is electric yet intimate. A must-visit for anyone who appreciates the finer things.",
    date: "2026-05-15",
  },
  {
    id: "2",
    name: "James Morrison",
    role: "Regular Patron",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80",
    rating: 5,
    text: "I&apos;ve been coming here for years, and it never disappoints. The staff remembers your name and your drink. It feels like home, but with much better cocktails. The live jazz nights are absolutely magical.",
    date: "2026-04-28",
  },
  {
    id: "3",
    name: "Sarah Williams",
    role: "Event Planner",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80",
    rating: 5,
    text: "We hosted our company&apos;s anniversary party here, and it was flawless. The private dining room, the customized cocktail menu, the impeccable service — everything exceeded expectations. Our guests are still talking about it!",
    date: "2026-04-10",
  },
  {
    id: "4",
    name: "Michael Torres",
    role: "Cocktail Enthusiast",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80",
    rating: 5,
    text: "As someone who takes cocktails very seriously, I can say The Crown is in a league of its own. The attention to detail, the quality of ingredients, and the creativity behind each drink is unparalleled. The Crown Jewel is a masterpiece.",
    date: "2026-03-22",
  },
  {
    id: "5",
    name: "Emily Parker",
    role: "Travel Blogger",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80",
    rating: 5,
    text: "I&apos;ve visited cocktail bars in London, Tokyo, and Dubai, but The Crown stands out as one of the best. The ambiance, the service, and most importantly, the drinks — all world-class. This is what a luxury pub should be.",
    date: "2026-03-05",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = testimonials.length - 1;
      if (next >= testimonials.length) next = 0;
      return next;
    });
  }, []);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const current = testimonials[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-deep-brown/20 to-background" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Testimonials
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              What Our <span className="text-gold-gradient">Guests Say</span>
            </h2>
          </FadeIn>
        </div>

        {/* Testimonial Carousel */}
        <FadeIn delay={0.2}>
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
              <Quote className="h-16 w-16 text-gold/20" />
            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-8 md:p-12 min-h-[400px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                  }}
                  className="text-center max-w-3xl"
                >
                  {/* Stars */}
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="h-5 w-5 text-gold fill-gold" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="font-serif text-xl md:text-2xl text-foreground/90 leading-relaxed mb-8 italic">
                    &ldquo;{current.text}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative"
                    >
                      <Image
                        src={current.avatar}
                        alt={current.name}
                        width={64}
                        height={64}
                        className="rounded-full object-cover border-2 border-gold/30"
                      />
                      <div className="absolute inset-0 rounded-full bg-gold/20 animate-pulse" />
                    </motion.div>
                    <div className="text-left">
                      <div className="font-semibold text-foreground">{current.name}</div>
                      <div className="text-sm text-gold">{current.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={() => paginate(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => paginate(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? "w-8 h-2 bg-gold"
                      : "w-2 h-2 bg-gold/30 hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={0.4}>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { value: "4.9", label: "Average Rating" },
              { value: "2,500+", label: "Reviews" },
              { value: "98%", label: "Recommend" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className="font-serif text-3xl font-bold text-gold">{stat.value}</div>
                <div className="text-xs text-foreground/50 mt-1 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
