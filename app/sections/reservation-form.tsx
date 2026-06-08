"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, CheckCircle, Wine, Phone, Mail, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const timeSlots = [
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30", "22:00", "22:30",
];

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, "9+"];

export function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    occasion: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <section id="reservation" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/40 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div>
            <FadeIn>
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
                Book Your Experience
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Reserve Your
                <span className="text-gold-gradient block">Perfect Table</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-foreground/60 text-lg leading-relaxed mb-10">
                Whether it&apos;s an intimate dinner for two or a celebration with friends, 
                we&apos;ll ensure your experience is nothing short of extraordinary. 
                Reserve your table and let us take care of the rest.
              </p>
            </FadeIn>

            {/* Contact Info Cards */}
            <FadeIn delay={0.3}>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Call us", value: "+1 (555) 123-4567", sub: "Available 24/7" },
                  { icon: Mail, label: "Email us", value: "reservations@thecrown.pub", sub: "We reply within 2 hours" },
                  { icon: MapPin, label: "Visit us", value: "123 Crown Street, Downtown", sub: "New York, NY 10001" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 p-4 glass rounded-xl gold-border-hover transition-all duration-300"
                  >
                    <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <div className="text-xs text-gold uppercase tracking-wider">{item.label}</div>
                      <div className="font-medium text-foreground">{item.value}</div>
                      <div className="text-xs text-foreground/50">{item.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>

            {/* Features */}
            <FadeIn delay={0.4}>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  "Private Dining Rooms",
                  "VIP Booths",
                  "Rooftop Terrace",
                  "Live Music Seating",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-foreground/60">
                    <Wine className="h-4 w-4 text-gold" />
                    {feature}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Form Side */}
          <FadeIn direction="right" delay={0.2}>
            <motion.div
              className="glass rounded-3xl p-8 md:p-10 gold-glow"
              whileHover={{ boxShadow: "0 0 40px rgba(201, 169, 98, 0.15)" }}
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100 }}
                  >
                    <CheckCircle className="h-20 w-20 text-gold mx-auto mb-6" />
                  </motion.div>
                  <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-foreground/60 mb-6">
                    We&apos;ve sent a confirmation to your email. We look forward to welcoming you!
                  </p>
                  <Button
                    variant="gold"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Make Another Reservation
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Full Name *
                      </label>
                      <Input
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Phone *
                      </label>
                      <Input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Occasion
                      </label>
                      <Input
                        placeholder="Birthday, Anniversary..."
                        value={formData.occasion}
                        onChange={(e) => handleChange("occasion", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        <Calendar className="h-4 w-4 inline mr-1" />
                        Date *
                      </label>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className={errors.date ? "border-red-500" : ""}
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        <Clock className="h-4 w-4 inline mr-1" />
                        Time *
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => handleChange("time", e.target.value)}
                        className={`flex h-12 w-full rounded-lg border bg-black/40 px-4 py-2 text-sm text-foreground shadow-sm transition-all duration-300 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 ${
                          errors.time ? "border-red-500" : "border-gold/20"
                        }`}
                      >
                        <option value="" className="bg-charcoal">Select time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time} className="bg-charcoal">{time}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        <Users className="h-4 w-4 inline mr-1" />
                        Guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => handleChange("guests", parseInt(e.target.value) || e.target.value)}
                        className="flex h-12 w-full rounded-lg border border-gold/20 bg-black/40 px-4 py-2 text-sm text-foreground shadow-sm transition-all duration-300 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
                      >
                        {guestOptions.map((num) => (
                          <option key={num} value={num} className="bg-charcoal">
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground/70 mb-2">
                      Special Requests
                    </label>
                    <Textarea
                      placeholder="Any dietary requirements, seating preferences, or special occasions..."
                      value={formData.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="w-full py-6 text-base"
                  >
                    Confirm Reservation
                  </Button>

                  <p className="text-xs text-foreground/40 text-center">
                    By confirming, you agree to our reservation policy. Cancellations must be made 24 hours in advance.
                  </p>
                </form>
              )}
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
