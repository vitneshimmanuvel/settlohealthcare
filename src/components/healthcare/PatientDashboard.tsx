import { useState } from "react";
import { Calendar, FileText, Pill, Clock, Heart, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { PatientProfile } from "./PatientProfile";

export function PatientDashboard() {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      date: "2024-01-15",
      time: "10:00 AM",
      type: "Follow-up",
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "General Practice",
      date: "2024-01-22",
      time: "2:30 PM",
      type: "Routine Checkup",
    },
  ]);

  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      medication: "Lisinopril 10mg",
      prescribed: "Dr. Sarah Johnson",
      date: "2024-01-10",
      refills: 2,
      status: "Active",
    },
    {
      id: 2,
      medication: "Metformin 500mg",
      prescribed: "Dr. Michael Chen",
      date: "2024-01-08",
      refills: 1,
      status: "Expiring Soon",
    },
  ]);

  const handleJoinCall = (appointmentId: number) => {
    toast({
      title: "Joining Video Call",
      description: "Connecting to your appointment video call...",
    });
  };

  const handleBookAppointment = () => {
    toast({
      title: "Appointment Booking",
      description: "Opening appointment scheduling system...",
    });
  };

  const handleRefillPrescription = (prescriptionId: number) => {
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    if (prescription) {
      setPrescriptions(prev => 
        prev.map(p => 
          p.id === prescriptionId 
            ? { ...p, status: "Refill Requested", refills: Math.max(0, p.refills - 1) }
            : p
        )
      );
      toast({
        title: "Refill Requested",
        description: `Your ${prescription.medication} refill has been requested and sent to the pharmacy.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-card rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Welcome back, John</h2>
            <p className="text-muted-foreground">Your health dashboard</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">98.6°F</div>
              <div className="text-sm text-muted-foreground">Last Vitals</div>
            </div>
            <Heart className="h-8 w-8 text-accent-foreground" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Appointments & Prescriptions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Appointments */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span>Upcoming Appointments</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-gradient-card rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{appointment.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {appointment.date} at {appointment.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">{appointment.type}</Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleJoinCall(appointment.id)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Join Call
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                className="w-full mt-4 bg-gradient-primary hover:shadow-hover transition-all"
                onClick={handleBookAppointment}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Book New Appointment
              </Button>
            </CardContent>
          </Card>

          {/* Prescriptions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Pill className="h-5 w-5 text-primary" />
                <span>Current Prescriptions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {prescriptions.map((prescription) => (
                  <div key={prescription.id} className="flex items-center justify-between p-4 bg-gradient-card rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <Pill className="h-6 w-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{prescription.medication}</h4>
                        <p className="text-sm text-muted-foreground">Prescribed by {prescription.prescribed}</p>
                        <p className="text-sm text-muted-foreground">{prescription.date} • {prescription.refills} refills left</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={prescription.status === "Active" ? "default" : "destructive"}
                        className={prescription.status === "Active" ? "bg-success text-white" : ""}
                      >
                        {prescription.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleRefillPrescription(prescription.id)}
                        disabled={prescription.refills === 0}
                      >
                        Refill
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Patient Profile */}
        <div>
          <PatientProfile />
        </div>
      </div>
    </div>
  );
}