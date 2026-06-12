"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Wine, Star, Clock, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Drink } from "@/types";

const categories = ["All", "Signature", "Classics", "Whiskey", "Gin", "Rum", "Non-Alcoholic"];

const drinks: Drink[] = [
  {
    id: "1",
    name: "The Crown Jewel",
    description: "A regal blend of aged bourbon, smoked maple syrup, and bitters, garnished with an edible gold leaf.",
    price: 24,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80",
    category: "Signature",
    alcoholContent: "40%",
    ingredients: ["Aged Bourbon", "Smoked Maple", "Angostura Bitters", "Gold Leaf"],
  },
  {
    id: "2",
    name: "Midnight Elixir",
    description: "Activated charcoal-infused gin with elderflower tonic, blackberries, and a hint of lavender.",
    price: 22,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80",
    category: "Signature",
    alcoholContent: "38%",
    ingredients: ["Charcoal Gin", "Elderflower Tonic", "Blackberries", "Lavender"],
  },
  {
    id: "3",
    name: "Smoked Old Fashioned",
    description: "Classic old fashioned with a twist — smoked over hickory wood chips for a rich, aromatic experience.",
    price: 20,
    image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&q=80",
    category: "Classics",
    alcoholContent: "42%",
    ingredients: ["Rye Whiskey", "Demerara Sugar", "Angostura Bitters", "Orange Peel"],
  },
  {
    id: "4",
    name: "Emerald Isle",
    description: "Irish whiskey mule with fresh ginger beer, lime, and a sprig of mint for refreshing complexity.",
    price: 18,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&q=80",
    category: "Whiskey",
    alcoholContent: "35%",
    ingredients: ["Irish Whiskey", "Ginger Beer", "Fresh Lime", "Mint"],
  },
  {
    id: "5",
    name: "Botanical Garden",
    description: "Botanical gin with cucumber, rose petals, and a splash of champagne for effervescence.",
    price: 21,
    image: "https://images.unsplash.com/photo-1586734565008-fbdbc166fd6c?q=80&w=916&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Gin",
    alcoholContent: "32%",
    ingredients: ["Botanical Gin", "Cucumber", "Rose Water", "Champagne"],
  },
  {
    id: "6",
    name: "Caribbean Sunset",
    description: "Aged rum with passion fruit, coconut cream, and nutmeg — a tropical paradise in a glass.",
    price: 19,
    image: "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&q=80",
    category: "Rum",
    alcoholContent: "30%",
    ingredients: ["Aged Rum", "Passion Fruit", "Coconut Cream", "Nutmeg"],
  },
  {
    id: "7",
    name: "Velvet Negroni",
    description: "Silky smooth negroni with barrel-aged gin, sweet vermouth, and Campari.",
    price: 20,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80",
    category: "Classics",
    alcoholContent: "28%",
    ingredients: ["Barrel-Aged Gin", "Sweet Vermouth", "Campari", "Orange Twist"],
  },
  {
    id: "8",
    name: "Virgin Mojito",
    description: "Refreshing mint, lime, and soda with muddled berries — all the flavor, none of the alcohol.",
    price: 12,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&q=80",
    category: "Non-Alcoholic",
    alcoholContent: "0%",
    ingredients: ["Fresh Mint", "Lime", "Soda Water", "Mixed Berries"],
  },
];

export function DrinkMenu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);

  const filteredDrinks = activeCategory === "All"
    ? drinks
    : drinks.filter((d) => d.category === activeCategory);

  return (
    <section id="drinks" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/20 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Our Selection
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              Signature <span className="text-gold-gradient">Drinks</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Each cocktail is a masterpiece, crafted with premium spirits and fresh ingredients
              by our award-winning mixologists.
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
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                  ? "bg-gold text-warm-black shadow-lg shadow-gold/20"
                  : "glass text-foreground/70 hover:text-foreground hover:border-gold/30"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Drinks Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredDrinks.map((drink, index) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => setSelectedDrink(drink)}
              >
                <div className="glass rounded-2xl overflow-hidden gold-border-hover transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gold/10">
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={drink.image}
                      alt={drink.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="gold" className="text-xs">
                        {drink.category}
                      </Badge>
                    </div>

                    {/* Price */}
                    <div className="absolute top-4 right-4">
                      <span className="font-serif text-xl font-bold text-gold">
                        ${drink.price}
                      </span>
                    </div>

                    {/* Hover Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                    >
                      <div className="text-center">
                        <Button variant="gold" size="sm" className="gap-2">
                          View Details <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                      {drink.name}
                    </h3>
                    <p className="text-sm text-foreground/50 mt-2 line-clamp-2">
                      {drink.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 mt-4 text-xs text-foreground/40">
                      <span className="flex items-center gap-1">
                        <Wine className="h-3 w-3" />
                        {drink.alcoholContent}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        5 min
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-gold" />
                        4.9
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Drink Detail Modal */}
        <AnimatePresence>
          {selectedDrink && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedDrink(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="glass-strong rounded-3xl max-w-2xl w-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-video">
                  <Image
                    src={selectedDrink.image}
                    alt={selectedDrink.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <button
                    onClick={() => setSelectedDrink(null)}
                    className="absolute top-4 right-4 h-10 w-10 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/20 transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Badge variant="gold" className="mb-3">{selectedDrink.category}</Badge>
                      <h3 className="font-serif text-3xl font-bold text-foreground">
                        {selectedDrink.name}
                      </h3>
                    </div>
                    <span className="font-serif text-3xl font-bold text-gold">
                      ${selectedDrink.price}
                    </span>
                  </div>
                  <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                    {selectedDrink.description}
                  </p>
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gold mb-3 uppercase tracking-wider">Ingredients</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrink.ingredients.map((ingredient, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-full glass text-sm text-foreground/80"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-foreground/50">
                      <span className="flex items-center gap-1">
                        <Wine className="h-4 w-4" />
                        {selectedDrink.alcoholContent} ABV
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-gold" />
                        4.9 Rating
                      </span>
                    </div>
                    <Button variant="gold">Add to Order</Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
