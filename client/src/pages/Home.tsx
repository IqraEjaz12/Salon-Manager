import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* spa treatment hero image */}
            <img 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000" 
              alt="Spa atmosphere" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
          </div>

          <div className="container relative z-10 px-4 mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider mb-6">
                PREMIUM BEAUTY & WELLNESS
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
                Reveal Your <br/>
                <span className="text-primary italic">Inner Radiance</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Experience world-class treatments in a sanctuary designed to rejuvenate your body and spirit. 
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-xl shadow-primary/20 hover:translate-y-[-2px] transition-all duration-300">
                    Book an Appointment
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="px-8 py-6 text-lg rounded-full hover:bg-secondary/50 border-primary/20 text-foreground transition-all">
                    View Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Expert Stylists</h3>
                <p className="text-muted-foreground">
                  Our team of professionals are masters of their craft, dedicated to perfection.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <Star className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Premium Products</h3>
                <p className="text-muted-foreground">
                  We use only the finest, eco-friendly products that are gentle on you and the earth.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">Relaxing Atmosphere</h3>
                <p className="text-muted-foreground">
                  Escape the rush of the city in our calm, meticulously designed sanctuary.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Service Teaser */}
        <section className="py-24 bg-secondary/30 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2 relative">
                <div className="absolute -inset-4 bg-primary/20 rounded-2xl transform -rotate-3"></div>
                {/* woman getting facial treatment */}
                <img 
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000" 
                  alt="Facial Treatment" 
                  className="rounded-2xl shadow-2xl relative z-10 w-full"
                />
              </div>
              <div className="md:w-1/2 space-y-6">
                <h2 className="text-4xl font-serif font-bold text-foreground">Signature Facial Treatments</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Our signature facials are tailored to your unique skin type. Using a combination of modern technology and ancient techniques, we restore your skin's natural glow and elasticity.
                </p>
                <Link href="/services">
                  <Button variant="link" className="text-primary p-0 h-auto font-semibold text-lg group">
                    Explore Treatments <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
