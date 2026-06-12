"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Award, Users, Wine, Calendar } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { Counter } from "@/components/animations/counter";

const stats = [
  { icon: Calendar, value: 1, suffix: "+", label: "Years Experience" },
  { icon: Wine, value: 25, suffix: "+", label: "Signature Cocktails" },
  { icon: Users, value: 50000, suffix: "+", label: "Happy Customers" },
  // { icon: Award, value: 200, suffix: "+", label: "Live Events" },
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/30 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <FadeIn direction="left" className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden"
              >
                <Image
                  src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80"
                  alt="Pub interior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
              <div className="grid gap-4 mt-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square rounded-2xl overflow-hidden"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80"
                    alt="Cocktail preparation"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square rounded-2xl overflow-hidden"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80"
                    alt="Bar atmosphere"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </motion.div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 gold-glow"
            >
              <div className="text-center">
                <div className="font-serif text-4xl font-bold text-gold">15+</div>
                <div className="text-sm text-foreground/70 mt-1">Years of<br />Excellence</div>
              </div>
            </motion.div>
          </FadeIn>

          {/* Content */}
          <div>
            <FadeIn>
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
                Our Story
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Where Every Sip
                <span className="text-gold-gradient block">Tells a Story</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                Founded in 2010, The Crown Pub House has evolved from a humble neighborhood
                bar into one of the city&apos;s most celebrated cocktail destinations. Our
                passion for mixology and commitment to excellence has earned us recognition
                among the world&apos;s finest establishments.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-foreground/60 leading-relaxed mb-8">
                Our master mixologists craft each drink with precision and artistry, using
                only the finest spirits, fresh ingredients, and house-made syrups. Every
                cocktail is a masterpiece, designed to tantalize your palate and elevate
                your evening.
              </p>
            </FadeIn>

            {/* <FadeIn delay={0.4}>
              <div className="flex items-center gap-4 mb-10">
                <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Award-Winning Mixology</div>
                  <div className="text-sm text-foreground/50">World Class Spirits 2024</div>
                </div>
              </div>
            </FadeIn> */}

            {/* Stats */}
            <div ref={ref}>
              <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="glass rounded-xl p-4 text-center gold-border-hover transition-all duration-300"
                    >
                      <stat.icon className="h-6 w-6 text-gold mx-auto mb-2" />
                      <div className="font-serif text-2xl font-bold text-gold">
                        <Counter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs text-foreground/50 mt-1">{stat.label}</div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
