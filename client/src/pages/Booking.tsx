import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useServices } from "@/hooks/use-services";
import { useCreateAppointment } from "@/hooks/use-appointments";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import { z } from "zod";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Calendar as CalendarIcon } from "lucide-react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Schema for the form, extending the API input to handle the date object properly
const formSchema = api.appointments.create.input.extend({
  serviceId: z.coerce.number().min(1, "Please select a service"),
  date: z.date({ required_error: "Please select a date and time" }),
});

export default function Booking() {
  const [, setLocation] = useLocation();
  // Parse query params manually since wouter doesn't provide a hook for it
  const searchParams = new URLSearchParams(window.location.search);
  const preselectedServiceId = searchParams.get("serviceId");

  const { data: services, isLoading: servicesLoading } = useServices();
  const { mutateAsync: createAppointment, isPending } = useCreateAppointment();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      serviceId: preselectedServiceId ? parseInt(preselectedServiceId) : undefined,
      notes: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const result = await createAppointment(data);
      toast({
        title: "Appointment Requested",
        description: "We've received your booking request. You'll receive a confirmation email shortly.",
        variant: "default", 
      });
      // Store the booking in localStorage and redirect to confirmation page
      localStorage.setItem("lastBooking", JSON.stringify(result));
      localStorage.setItem("services", JSON.stringify(services));
      setTimeout(() => setLocation('/booking-confirmation'), 500); // Redirect to confirmation page
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl shadow-black/5 overflow-hidden border border-border/50">
            <div className="grid md:grid-cols-5 h-full">
              
              {/* Sidebar / Info Panel */}
              <div className="md:col-span-2 bg-primary/5 p-8 border-r border-border/50 flex flex-col justify-center">
                <div className="mb-8">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-4">Book Your Visit</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Complete the form to schedule your appointment. We recommend booking at least 48 hours in advance to ensure availability.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                      <span className="font-serif font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Select Service</h3>
                      <p className="text-xs text-muted-foreground">Choose from our exclusive menu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                      <span className="font-serif font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Pick a Date</h3>
                      <p className="text-xs text-muted-foreground">Find a time that works for you</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                      <span className="font-serif font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Confirm</h3>
                      <p className="text-xs text-muted-foreground">We'll handle the rest</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Panel */}
              <div className="md:col-span-3 p-8 md:p-10 bg-white">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    {/* Service Selection */}
                    <FormField
                      control={form.control}
                      name="serviceId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service</FormLabel>
                          <Select 
                            onValueChange={(val) => field.onChange(parseInt(val))} 
                            defaultValue={field.value?.toString()}
                            disabled={servicesLoading}
                          >
                            <FormControl>
                              <SelectTrigger className="h-12 bg-background border-input focus:ring-primary/20 transition-all">
                                <SelectValue placeholder="Select a treatment" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {services?.map((service) => (
                                <SelectItem key={service.id} value={service.id.toString()}>
                                  {service.name} ({service.duration}m) - ${(service.price / 100).toFixed(0)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Date Picker */}
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date & Time</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "h-12 w-full pl-3 text-left font-normal border-input hover:bg-background hover:text-primary transition-all",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date > addDays(new Date(), 90)
                                }
                                initialFocus
                                className="rounded-md border shadow-lg"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Personal Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" {...field} className="h-12 bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="customerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 555-5555" {...field} className="h-12 bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@example.com" {...field} className="h-12 bg-background" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Special Requests</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any allergies or preferences we should know about?" 
                              className="min-h-[100px] resize-none bg-background"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 mt-4"
                      disabled={isPending}
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
