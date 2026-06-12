"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";

const openingHours = [
  { day: "Monday — Thursday", hours: "16:00 — 00:00" },
  { day: "Friday", hours: "16:00 — 02:00" },
  { day: "Saturday", hours: "14:00 — 03:00" },
  { day: "Sunday", hours: "14:00 — 23:00" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
];

export function LocationSection() {
  return (
    <section id="location" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/30 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Find Us
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              Visit <span className="text-gold-gradient">The Whisper</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Located in the heart of downtown, we&apos;re easy to find and hard to forget.
              Come experience the magic for yourself.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map / Image */}
          <FadeIn direction="left">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="relative rounded-3xl overflow-hidden glass"
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80"
                  alt="The Crown Pub House exterior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Location Pin */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative">
                    <div className="h-12 w-12 rounded-full bg-gold flex items-center justify-center shadow-lg shadow-gold/30">
                      <MapPin className="h-6 w-6 text-warm-black" />
                    </div>
                    <div className="absolute inset-0 rounded-full bg-gold/30 animate-ping" />
                  </div>
                </motion.div>

                {/* Address Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">123 Crown Street</div>
                        <div className="text-sm text-foreground/60">Downtown, New York, NY 10001</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeIn>

          {/* Info Cards */}
          <div className="space-y-6">
            {/* Opening Hours */}
            <FadeIn direction="right" delay={0.1}>
              <motion.div
                whileHover={{ y: -3 }}
                className="glass rounded-2xl p-6 gold-border-hover transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  {openingHours.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-gold/10 last:border-0"
                    >
                      <span className="text-foreground/70">{item.day}</span>
                      <span className="font-medium text-gold">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </FadeIn>

            {/* Contact Info */}
            <FadeIn direction="right" delay={0.2}>
              <motion.div
                whileHover={{ y: -3 }}
                className="glass rounded-2xl p-6 gold-border-hover transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Phone className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">Contact Us</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                    { icon: Mail, label: "Email", value: "hello@thecrown.pub" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <item.icon className="h-4 w-4 text-gold" />
                      <div>
                        <div className="text-xs text-foreground/50">{item.label}</div>
                        <div className="text-sm text-foreground">{item.value}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </FadeIn>

            {/* Social Links */}
            <FadeIn direction="right" delay={0.3}>
              <motion.div
                whileHover={{ y: -3 }}
                className="glass rounded-2xl p-6 gold-border-hover transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <ExternalLink className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">Follow Us</h3>
                </div>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="h-12 w-12 rounded-xl glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                </div>
                <p className="text-sm text-foreground/50 mt-4">
                  Follow us for exclusive updates, behind-the-scenes content, and special offers.
                </p>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
