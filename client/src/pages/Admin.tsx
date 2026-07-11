import { useAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointments";
import { useServices } from "@/hooks/use-services";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Loader2, Check, X, Filter } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";

export default function Admin() {
  const { data: appointments = [], isLoading, error } = useAppointments();
  const { data: services = [] } = useServices();
  const { mutate: updateStatus } = useUpdateAppointmentStatus();
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  const getServiceName = (id: number) => {
    return services?.find(s => s.id === id)?.name || "Unknown Service";
  };

  const filteredAppointments = appointments?.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  return (
    <div className="min-h-screen bg-secondary/10 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Manage appointments and schedules</p>
          </div>
          
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-border">
            {(['all', 'pending', 'confirmed', 'cancelled'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  filter === status 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-8 text-center">
            <p className="text-destructive font-medium mb-2">Error loading appointments</p>
            <p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : 'Failed to fetch appointments'}</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-secondary/30 border-b border-border">
                    <th className="p-4 font-semibold text-sm text-foreground">Customer</th>
                    <th className="p-4 font-semibold text-sm text-foreground">Service</th>
                    <th className="p-4 font-semibold text-sm text-foreground">Date & Time</th>
                    <th className="p-4 font-semibold text-sm text-foreground">Status</th>
                    <th className="p-4 font-semibold text-sm text-foreground">Contact</th>
                    <th className="p-4 font-semibold text-sm text-foreground text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredAppointments?.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-muted-foreground">
                        No appointments found.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments?.map((apt) => (
                      <tr key={apt.id} className="hover:bg-secondary/10 transition-colors">
                        <td className="p-4">
                          <div className="font-medium text-foreground">{apt.customerName}</div>
                          {apt.notes && (
                            <div className="text-xs text-muted-foreground mt-1 max-w-[200px] truncate" title={apt.notes}>
                              Note: {apt.notes}
                            </div>
                          )}
                        </td>
                        <td className="p-4 text-sm">{getServiceName(apt.serviceId)}</td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {format(new Date(apt.date), "MMM d, yyyy")}
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            apt.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          <div>{apt.customerEmail}</div>
                          <div>{apt.customerPhone}</div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            {apt.status === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                                  onClick={() => updateStatus({ id: apt.id, status: 'confirmed' })}
                                  title="Confirm"
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                  onClick={() => updateStatus({ id: apt.id, status: 'cancelled' })}
                                  title="Cancel"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            {apt.status === 'confirmed' && (
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8 px-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => updateStatus({ id: apt.id, status: 'cancelled' })}
                              >
                                Cancel
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
