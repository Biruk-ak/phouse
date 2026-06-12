"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChefHat, Flame, Leaf, Star, Clock, Wine } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { FoodItem } from "@/types";

const foodCategories = [
  { id: "starters", label: "Starters", icon: Leaf },
  { id: "mains", label: "Main Course", icon: Flame },
  { id: "desserts", label: "Desserts", icon: Star },
  { id: "sharing", label: "Sharing Platters", icon: ChefHat },
];

const foodItems: FoodItem[] = [
  {
    id: "1",
    name: "Truffle Arancini",
    description: "Crispy risotto balls infused with black truffle, served with garlic aioli and micro herbs.",
    price: 16,
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80",
    category: "starters",
    chefRecommended: true,
    calories: 320,
  },
  {
    id: "2",
    name: "Wagyu Beef Sliders",
    description: "Three mini burgers with aged wagyu, caramelized onions, and truffle cheese on brioche.",
    price: 22,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80",
    category: "starters",
    calories: 480,
  },
  {
    id: "3",
    name: "Burrata & Heirloom Tomatoes",
    description: "Creamy burrata with vine-ripened tomatoes, basil oil, and aged balsamic reduction.",
    price: 18,
    image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e24?auto=format&fit=crop&q=80",
    category: "starters",
    chefRecommended: true,
    calories: 280,
  },
  {
    id: "4",
    name: "Pan-Seared Duck Breast",
    description: "Sous vide duck with cherry gastrique, parsnip purée, and crispy kale.",
    price: 34,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80",
    category: "mains",
    chefRecommended: true,
    calories: 520,
  },
  {
    id: "5",
    name: "Lobster Thermidor",
    description: "Whole lobster with cognac cream sauce, gruyère crust, and herb butter.",
    price: 48,
    image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&q=80",
    category: "mains",
    calories: 640,
  },
  {
    id: "6",
    name: "Wagyu Ribeye Steak",
    description: "A5 wagyu with bone marrow butter, roasted garlic, and truffle jus.",
    price: 65,
    image: "https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&q=80",
    category: "mains",
    chefRecommended: true,
    calories: 780,
  },
  {
    id: "7",
    name: "Dark Chocolate Fondant",
    description: "Molten center chocolate cake with vanilla bean ice cream and gold leaf.",
    price: 16,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80",
    category: "desserts",
    chefRecommended: true,
    calories: 420,
  },
  {
    id: "8",
    name: "Citrus Panna Cotta",
    description: "Silky vanilla panna cotta with yuzu curd and candied orange peel.",
    price: 14,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80",
    category: "desserts",
    calories: 280,
  },
  {
    id: "9",
    name: "Charcuterie Board",
    description: "Selection of cured meats, artisan cheeses, pickles, and house-made crackers.",
    price: 32,
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80",
    category: "sharing",
    calories: 890,
  },
  {
    id: "10",
    name: "Seafood Tower",
    description: "Oysters, prawns, crab legs, and caviar with champagne mignonette.",
    price: 85,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80",
    category: "sharing",
    chefRecommended: true,
    calories: 450,
  },
];

export function FoodMenu() {
  const [activeTab, setActiveTab] = useState("starters");

  const filteredItems = foodItems.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-deep-brown/20 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Culinary Excellence
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
              Food <span className="text-gold-gradient">Menu</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              From gourmet small plates to hearty mains, our kitchen delivers 
              exceptional flavors that perfectly complement your drinks.
            </p>
          </FadeIn>
        </div>

        {/* Tabs */}
        <FadeIn delay={0.3}>
          <Tabs defaultValue="starters" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="w-full max-w-2xl mx-auto mb-12 flex flex-wrap justify-center h-auto gap-2 p-2">
              {foodCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-gold/20 data-[state=active]:text-gold"
                >
                  <category.icon className="h-4 w-4" />
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {foodCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    {foodItems
                      .filter((item) => item.category === category.id)
                      .map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.01 }}
                          className="group"
                        >
                          <div className="glass rounded-2xl p-5 flex gap-5 gold-border-hover transition-all duration-300 hover:shadow-xl hover:shadow-gold/5">
                            {/* Image */}
                            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              {item.chefRecommended && (
                                <div className="absolute top-2 left-2">
                                  <Badge variant="gold" className="text-[10px] px-2 py-0.5">
                                    <ChefHat className="h-3 w-3 mr-1" />
                                    Chef&apos;s Pick
                                  </Badge>
                                </div>
                              )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4">
                                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-gold transition-colors truncate">
                                  {item.name}
                                </h3>
                                <span className="font-serif text-xl font-bold text-gold flex-shrink-0">
                                  ${item.price}
                                </span>
                              </div>
                              <p className="text-sm text-foreground/50 mt-2 line-clamp-2">
                                {item.description}
                              </p>
                              <div className="flex items-center gap-4 mt-3 text-xs text-foreground/40">
                                {item.calories && (
                                  <span className="flex items-center gap-1">
                                    <Flame className="h-3 w-3" />
                                    {item.calories} cal
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  20-30 min
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            ))}
          </Tabs>
        </FadeIn>

        {/* Chef's Special Banner */}
        <FadeIn delay={0.5}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="mt-16 glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[100px]" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <Badge variant="gold" className="mb-4">Limited Time</Badge>
                <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
                  Chef&apos;s Tasting Menu
                </h3>
                <p className="text-foreground/60 mb-6 max-w-lg">
                  Experience a curated 7-course journey through our finest creations, 
                  perfectly paired with signature cocktails. An unforgettable culinary adventure.
                </p>
                <div className="flex items-center gap-6 text-sm text-foreground/50">
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gold" />
                    2.5 Hours
                  </span>
                  <span className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-gold" />
                    7 Courses
                  </span>
                  <span className="flex items-center gap-2">
                    <Wine className="h-4 w-4 text-gold" />
                    Pairings Included
                  </span>
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-5xl font-bold text-gold mb-2">$120</div>
                <div className="text-sm text-foreground/50 mb-4">per person</div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-gold to-gold-light text-warm-black font-semibold rounded-xl shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 transition-all"
                >
                  Book Experience
                </motion.button>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
