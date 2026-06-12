"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Music, Disc3, Tv, Sparkles, Calendar, Clock, MapPin, Ticket } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Event } from "@/types";

const events: Event[] = [
  {
    id: "1",
    title: "Jazz & Soul Night",
    description: "Live jazz performances by The Midnight Quartet. Experience smooth melodies and soulful rhythms in an intimate setting.",
    date: "2026-06-15",
    time: "20:00 - 23:00",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80",
    category: "live-music",
    featured: true,
    price: 25,
  },
  {
    id: "2",
    title: "DJ Eclipse — House Night",
    description: "International DJ Eclipse brings the best of deep house and techno. Dance until dawn with state-of-the-art sound and lighting.",
    date: "2026-06-20",
    time: "22:00 - 04:00",
    image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&q=80",
    category: "dj",
    featured: true,
    price: 30,
  },
  {
    id: "3",
    title: "Champions League Final",
    description: "Watch the biggest match of the year on our 4K screens with surround sound. Special match-day menu and drinks packages available.",
    date: "2026-06-28",
    time: "19:00 - 23:00",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80",
    category: "sports",
    price: 15,
  },
  {
    id: "4",
    title: "Whiskey Tasting Evening",
    description: "Join our master distiller for an exclusive tasting of rare single malts and bourbons from around the world.",
    date: "2026-07-05",
    time: "18:00 - 21:00",
    image: "https://images.unsplash.com/photo-1527281400683-33e4c5e5d9c7?auto=format&fit=crop&q=80",
    category: "special",
    featured: true,
    price: 65,
  },
  {
    id: "5",
    title: "Acoustic Sundays",
    description: "Unwind with live acoustic performances every Sunday. Perfect for a relaxed evening with friends and great wine.",
    date: "Every Sunday",
    time: "17:00 - 21:00",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80",
    category: "live-music",
    price: 0,
  },
  {
    id: "6",
    title: "Cocktail Masterclass",
    description: "Learn the art of mixology from our award-winning bartenders. Create and enjoy three signature cocktails.",
    date: "2026-07-12",
    time: "16:00 - 19:00",
    image: "https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=80",
    category: "special",
    price: 55,
  },
];

const categoryIcons = {
  "live-music": Music,
  "dj": Disc3,
  "sports": Tv,
  "special": Sparkles,
};

const categoryLabels = {
  "live-music": "Live Music",
  "dj": "DJ Night",
  "sports": "Sports",
  "special": "Special Event",
};

export function EventsSection() {
  const featuredEvents = events.filter((e) => e.featured);
  const regularEvents = events.filter((e) => !e.featured);

  return (
    <section id="events" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/30 to-background" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              What&apos;s On
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              Upcoming <span className="text-gold-gradient">Events</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              From live music to exclusive tastings, there&apos;s always something 
              exciting happening at The Crown.
            </p>
          </FadeIn>
        </div>

        {/* Featured Events */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredEvents.map((event, index) => {
            const Icon = categoryIcons[event.category];
            return (
              <StaggerItem key={event.id}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group relative glass rounded-2xl overflow-hidden gold-border-hover transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="gold" className="gap-1">
                        <Icon className="h-3 w-3" />
                        {categoryLabels[event.category]}
                      </Badge>
                    </div>

                    {/* Featured Badge */}
                    {event.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-red-500/80 text-white border-0">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}

                    {/* Date Overlay */}
                    <div className="absolute bottom-4 left-4">
                      <div className="glass rounded-lg px-3 py-2 text-center">
                        <div className="text-xs text-gold uppercase tracking-wider">
                          {event.date === "Every Sunday" ? "Every" : new Date(event.date).toLocaleString("en-US", { month: "short" })}
                        </div>
                        <div className="font-serif text-xl font-bold text-foreground">
                          {event.date === "Every Sunday" ? "Sun" : new Date(event.date).getDate()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-gold transition-colors mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-foreground/50 mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-foreground/40 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Main Hall
                      </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl font-bold text-gold">
                        {event.price === 0 ? "Free" : `$${event.price}`}
                      </span>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Ticket className="h-3 w-3" />
                        Book Now
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Regular Events List */}
        <FadeIn>
          <div className="glass rounded-2xl p-6 md:p-8">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
              More <span className="text-gold">Events</span>
            </h3>
            <div className="space-y-4">
              {regularEvents.map((event, index) => {
                const Icon = categoryIcons[event.category];
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                  >
                    {/* Date */}
                    <div className="flex-shrink-0 w-16 h-16 glass rounded-xl flex flex-col items-center justify-center">
                      <span className="text-xs text-gold uppercase">
                        {event.date === "Every Sunday" ? "Every" : new Date(event.date).toLocaleString("en-US", { month: "short" })}
                      </span>
                      <span className="font-serif text-xl font-bold text-foreground">
                        {event.date === "Every Sunday" ? "Sun" : new Date(event.date).getDate()}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="gold" className="text-[10px] gap-1">
                          <Icon className="h-3 w-3" />
                          {categoryLabels[event.category]}
                        </Badge>
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                        {event.title}
                      </h4>
                      <p className="text-sm text-foreground/50 line-clamp-1">
                        {event.description}
                      </p>
                    </div>

                    {/* Time & Price */}
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-foreground/40 flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {event.time.split(" - ")[0]}
                      </span>
                      <span className="font-serif text-lg font-bold text-gold">
                        {event.price === 0 ? "Free" : `$${event.price}`}
                      </span>
                      <Button variant="ghost" size="sm" className="text-gold hover:text-gold hover:bg-gold/10">
                        Details
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
