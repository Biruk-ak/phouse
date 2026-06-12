"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import type { GalleryImage } from "@/types";

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80",
    alt: "Signature cocktails",
    category: "drinks",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80",
    alt: "Bar interior",
    category: "venue",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80",
    alt: "Cocktail preparation",
    category: "drinks",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=80",
    alt: "Mixology class",
    category: "events",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80",
    alt: "Live music night",
    category: "events",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&q=80",
    alt: "Gourmet food",
    category: "food",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80",
    alt: "DJ night",
    category: "events",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&q=80",
    alt: "Whiskey collection",
    category: "drinks",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80",
    alt: "Gourmet burger",
    category: "food",
  },
  {
    id: "10",
    src: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80",
    alt: "Charcuterie board",
    category: "food",
  },
  {
    id: "11",
    src: "https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&q=80",
    alt: "Lobster dish",
    category: "food",
  },
  {
    id: "12",
    src: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&q=80",
    alt: "Smoked cocktail",
    category: "drinks",
  },
];

const categories = ["All", "drinks", "food", "events", "venue"];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (image: GalleryImage, index: number) => {
    setLightboxImage(image);
    setLightboxIndex(index);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    const newIndex = direction === "next"
      ? (lightboxIndex + 1) % filteredImages.length
      : (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    setLightboxIndex(newIndex);
    setLightboxImage(filteredImages[newIndex]);
  };

  return (
    <section id="gallery" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-deep-brown/10 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Visual Journey
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              Our <span className="text-gold-gradient">Gallery</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Glimpses of the unforgettable moments and exquisite creations 
              that define The Crown experience.
            </p>
          </FadeIn>
        </div>

        {/* Category Filters */}
        <FadeIn delay={0.3}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                  activeCategory === category
                    ? "bg-gold text-warm-black shadow-lg shadow-gold/20"
                    : "glass text-foreground/70 hover:text-foreground hover:border-gold/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="break-inside-avoid"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl"
                  onClick={() => openLightbox(image, index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="h-14 w-14 rounded-full glass flex items-center justify-center"
                    >
                      <ZoomIn className="h-6 w-6 text-gold" />
                    </motion.div>
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm text-foreground font-medium">{image.alt}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
            onClick={() => setLightboxImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 z-10 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("prev");
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("next");
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxImage.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-5xl max-h-[80vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                fill
                className="object-contain rounded-2xl"
              />
              <p className="text-center text-foreground/70 mt-4 text-lg">
                {lightboxImage.alt}
              </p>
            </motion.div>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2">
              <span className="text-sm text-gold">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
