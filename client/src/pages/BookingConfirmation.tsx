import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { CheckCircle2, ArrowLeft, Calendar, Clock, User, Mail, Phone } from "lucide-react";
import { useService } from "@/hooks/use-services";

interface BookingData {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: number;
  date: string;
  notes: string;
}

export default function BookingConfirmation() {
  const [, setLocation] = useLocation();
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [serviceName, setServiceName] = useState<string>("");

  useEffect(() => {
    // Get booking data from localStorage
    const storedBooking = localStorage.getItem("lastBooking");
    if (storedBooking) {
      try {
        const data = JSON.parse(storedBooking);
        setBooking(data);
        // Fetch service name
        const storedServices = localStorage.getItem("services");
        if (storedServices) {
          const services = JSON.parse(storedServices);
          const service = services.find((s: any) => s.id === data.serviceId);
          if (service) {
            setServiceName(service.name);
          }
        }
      } catch (error) {
        console.error("Failed to parse booking data", error);
        setLocation("/");
      }
    } else {
      // No booking found, redirect to home
      setLocation("/");
    }
  }, []);

  if (!booking) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Confirmation Card */}
            <div className="bg-white rounded-2xl shadow-xl shadow-black/5 overflow-hidden border border-border/50 p-8 md:p-12">
              {/* Success Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
              </div>

              {/* Confirmation Message */}
              <h1 className="text-4xl font-serif font-bold text-center text-foreground mb-3">
                Booking Confirmed!
              </h1>
              <p className="text-center text-muted-foreground mb-12">
                Your appointment has been successfully scheduled. We've sent a confirmation to your email.
              </p>

              {/* Appointment Details */}
              <div className="bg-secondary/30 rounded-xl p-8 mb-8 space-y-6">
                {/* Service */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Service</p>
                    <p className="text-lg font-semibold text-foreground">{serviceName}</p>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="text-lg font-semibold text-foreground">
                      {format(new Date(booking.date), "EEEE, MMMM d, yyyy")} at {format(new Date(booking.date), "p")}
                    </p>
                  </div>
                </div>

                {/* Customer Name */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="text-lg font-semibold text-foreground">{booking.customerName}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-lg font-semibold text-foreground">{booking.customerEmail}</p>
                  </div>
                </div>

                {/* Phone */}
                {booking.customerPhone && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="text-lg font-semibold text-foreground">{booking.customerPhone}</p>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {booking.notes && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                      <span className="text-sm font-bold">N</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Special Requests</p>
                      <p className="text-lg text-foreground italic">{booking.notes}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-8">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  A confirmation email has been sent to <span className="font-semibold">{booking.customerEmail}</span>. Please check your inbox. Our team will reach out shortly to confirm your appointment.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  onClick={() => setLocation("/")}
                  className="flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Button>
                <Button
                  onClick={() => setLocation("/services")}
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  Browse More Services
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Icon placeholder for import
function Sparkles(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}
