import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useServices } from "@/hooks/use-services";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const { data: services, isLoading, error } = useServices();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pb-24">
        {/* Header */}
        <div className="bg-secondary/30 py-20 mb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Our Menu</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our curated selection of premium beauty treatments designed to revitalize and inspire.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center text-destructive py-12">
              <p>Failed to load services. Please try again later.</p>
            </div>
          ) : (
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services?.map((service) => (
                <motion.div 
                  key={service.id} 
                  variants={item}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/5 border border-border/50 transition-all duration-300"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={service.imageUrl} 
                      alt={service.name} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                       <span className="text-white font-serif italic text-lg">{service.category}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-serif font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-sm text-primary font-medium tracking-wide">
                          {service.duration} MIN
                        </p>
                      </div>
                      <span className="text-lg font-bold text-foreground bg-secondary/50 px-3 py-1 rounded-full">
                        ${(service.price / 100).toFixed(0)}
                      </span>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                    
                    <Link href={`/booking?serviceId=${service.id}`}>
                      <Button className="w-full bg-background border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 font-semibold">
                        Book Appointment
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
