"use client";

import { motion } from "framer-motion";
import { Wine, Instagram, Facebook, Twitter, Youtube, Send, ArrowUp, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/animations/fade-in";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#about" },
  { label: "Drinks Menu", href: "#drinks" },
  // { label: "Food Menu", href: "#menu" },
  // { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  // { label: "Reservations", href: "#reservation" },
  { label: "Contact", href: "#location" },
];

const services = [
  "Private Events",
  "Corporate Functions",
  "Cocktail Classes",
  "VIP Membership",
  "Gift Cards",
  "Catering",
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal to-warm-black" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        {/* <FadeIn>
          <div className="glass rounded-3xl p-8 md:p-12 mb-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[100px]" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the <span className="text-gold-gradient">Inner Circle</span>
              </h3>
              <p className="text-foreground/60 max-w-lg mx-auto mb-8">
                Subscribe for exclusive offers, event invitations, and insider news 
                from The Crown. Be the first to know what&apos;s happening.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 flex-1"
                />
                <Button variant="gold" className="h-12 px-6 gap-2">
                  <Send className="h-4 w-4" />
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-foreground/40 mt-4">
                By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </FadeIn> */}

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <FadeIn delay={0.1}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Wine className="h-8 w-8 text-gold" />
                <div>
                  <span className="font-serif text-xl font-bold text-gold">The Whisper</span>
                  <span className="block text-[10px] text-gold/60 tracking-[0.3em] uppercase">
                    Pub & Lounge
                  </span>
                </div>
              </div>
              <p className="text-foreground/50 text-sm leading-relaxed mb-6">
                Where artisanal cocktails meet electric atmosphere.
                Experience the perfect blend of sophistication and revelry
                in the heart of the city.
              </p>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter, Youtube].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-10 w-10 rounded-lg glass flex items-center justify-center text-gold/60 hover:text-gold hover:bg-gold/10 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={0.2}>
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-foreground/50 hover:text-gold transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Services */}
          <FadeIn delay={0.3}>
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
                Services
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-foreground/50 hover:text-gold transition-colors text-sm cursor-pointer"
                  >
                    {service}
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Contact */}
          <FadeIn delay={0.4}>
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
                Contact
              </h4>
              <div className="space-y-4">
                <div className="text-sm">
                  <div className="text-foreground/50 mb-1">Address</div>
                  <div className="text-foreground">123 Crown Street</div>
                  <div className="text-foreground">New York, NY 10001</div>
                </div>
                <div className="text-sm">
                  <div className="text-foreground/50 mb-1">Phone</div>
                  <div className="text-foreground">+1 (555) 123-4567</div>
                </div>
                <div className="text-sm">
                  <div className="text-foreground/50 mb-1">Email</div>
                  <div className="text-foreground">hello@thewhisper.pub</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <Separator className="mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-foreground/40 text-center md:text-left">
            © 2026 The Whisper   Pub House. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm text-foreground/40">
            <button className="hover:text-gold transition-colors">Privacy Policy</button>
            <button className="hover:text-gold transition-colors">Terms of Service</button>
            <button className="hover:text-gold transition-colors">Cookie Policy</button>
          </div>
          {/* <div className="flex items-center gap-1 text-sm text-foreground/40">
            Made with <Heart className="h-3 w-3 text-gold fill-gold" /> in New York
          </div> */}
        </div>

        {/* Back to Top */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-all z-40 shadow-lg shadow-gold/10"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      </div>
    </footer>
  );
}
