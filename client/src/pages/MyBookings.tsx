import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Loader2, Mail, Calendar, Clock, Briefcase, AlertCircle } from "lucide-react";
import { useServices } from "@/hooks/use-services";

interface BookingData {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: number;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes: string;
  createdAt: string;
}

export default function MyBookings() {
  const [email, setEmail] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const { data: services = [] } = useServices();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    setIsLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const res = await fetch(`/api/appointments/by-email?email=${encodeURIComponent(email)}`);
      if (!res.ok) {
        throw new Error("Failed to fetch bookings");
      }
      const data = await res.json();
      setBookings(data || []);
      setSearchEmail(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch bookings");
      setBookings([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getServiceName = (id: number) => {
    return services.find(s => s.id === id)?.name || "Unknown Service";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'pending':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-grow py-12 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-serif font-bold text-foreground mb-4">My Bookings</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                View and manage all your beauty salon appointments in one place
              </p>
            </div>

            {/* Search Form */}
            <div className="bg-white rounded-2xl shadow-lg shadow-black/5 border border-border/50 p-8 mb-8">
              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Enter Your Email Address
                  </label>
                  <div className="flex gap-3">
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 bg-background flex-1"
                      data-testid="input-email-search"
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="bg-primary hover:bg-primary/90 text-white px-8 h-12"
                      data-testid="button-search-bookings"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Searching...
                        </>
                      ) : (
                        "View My Bookings"
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </div>

            {/* Results */}
            {hasSearched && (
              <>
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-8" data-testid="alert-error">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-destructive" />
                      <div>
                        <p className="font-semibold text-destructive">Error</p>
                        <p className="text-sm text-muted-foreground">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {!error && bookings.length === 0 && (
                  <div className="bg-white rounded-2xl shadow-lg shadow-black/5 border border-border/50 p-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Bookings Found</h3>
                    <p className="text-muted-foreground mb-6">
                      You don't have any appointments yet. <br />
                      Let's book your first visit!
                    </p>
                  </div>
                )}

                {!error && bookings.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-serif font-bold text-foreground">
                        Your Appointments ({bookings.length})
                      </h2>
                    </div>

                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="bg-white rounded-xl shadow-sm border border-border/50 overflow-hidden hover:shadow-md transition-shadow duration-300"
                        data-testid={`card-booking-${booking.id}`}
                      >
                        <div className="p-6 md:p-8">
                          <div className="grid md:grid-cols-5 gap-6">
                            {/* Service */}
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <Briefcase className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-semibold">Service</p>
                                <p className="text-foreground font-semibold">{getServiceName(booking.serviceId)}</p>
                              </div>
                            </div>

                            {/* Date */}
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <Calendar className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-semibold">Date</p>
                                <p className="text-foreground font-semibold">
                                  {format(new Date(booking.date), "MMM d, yyyy")}
                                </p>
                              </div>
                            </div>

                            {/* Time */}
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <Clock className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-semibold">Time</p>
                                <p className="text-foreground font-semibold">
                                  {format(new Date(booking.date), "h:mm a")}
                                </p>
                              </div>
                            </div>

                            {/* Status */}
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <AlertCircle className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-semibold">Status</p>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </span>
                              </div>
                            </div>

                            {/* Booking ID */}
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <span className="text-sm font-bold">#</span>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-semibold">Booking ID</p>
                                <p className="text-foreground font-semibold">{booking.id}</p>
                              </div>
                            </div>
                          </div>

                          {/* Notes */}
                          {booking.notes && (
                            <div className="mt-6 pt-6 border-t border-border/50">
                              <p className="text-xs text-muted-foreground font-semibold mb-2">Special Requests</p>
                              <p className="text-foreground italic text-sm">{booking.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {!hasSearched && (
              <div className="bg-white rounded-2xl shadow-lg shadow-black/5 border border-border/50 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground text-lg">
                  Enter your email address above to view your bookings
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
