import { useState } from "react";
import { Clock, User, AlertCircle, CheckCircle, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function PatientQueue() {
  const { toast } = useToast();
  
  const [waitingPatients, setWaitingPatients] = useState([
    {
      id: 1,
      name: "Emma Wilson",
      appointment: "10:00 AM",
      waitTime: "5 min",
      priority: "normal",
      reason: "Follow-up",
      status: "waiting",
    },
    {
      id: 2,
      name: "Michael Brown",
      appointment: "10:30 AM",
      waitTime: "0 min",
      priority: "urgent",
      reason: "Chest Pain",
      status: "ready",
    },
    {
      id: 3,
      name: "Sarah Davis",
      appointment: "11:00 AM",
      waitTime: "-25 min",
      priority: "normal",
      reason: "Checkup",
      status: "scheduled",
    },
    {
      id: 4,
      name: "Robert Johnson",
      appointment: "11:30 AM",
      waitTime: "-55 min",
      priority: "normal",
      reason: "Lab Results",
      status: "scheduled",
    },
  ]);

  const completedToday = [
    { name: "John Smith", time: "9:00 AM", satisfaction: 5 },
    { name: "Mary Wilson", time: "9:30 AM", satisfaction: 4 },
    { name: "David Brown", time: "8:30 AM", satisfaction: 5 },
  ];

  const handleCallPatient = (patientId: number) => {
    const patient = waitingPatients.find(p => p.id === patientId);
    if (patient) {
      setWaitingPatients(prev => prev.filter(p => p.id !== patientId));
      toast({
        title: "Patient Called",
        description: `${patient.name} has been called to the examination room.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Queue */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Patient Queue</span>
            <Badge variant="secondary">{waitingPatients.length} patients</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {waitingPatients.map((patient) => (
              <div key={patient.id} className="p-3 bg-gradient-card rounded-lg border hover:shadow-card transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      patient.status === "ready" ? "bg-success/10 text-success" :
                      patient.status === "waiting" ? "bg-warning/10 text-warning" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {patient.status === "ready" ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : patient.status === "waiting" ? (
                        <Clock className="h-5 w-5" />
                      ) : (
                        <Calendar className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{patient.name}</h4>
                      <p className="text-sm text-muted-foreground">{patient.reason}</p>
                    </div>
                  </div>
                  {patient.priority === "urgent" && (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">
                      Scheduled: {patient.appointment}
                    </span>
                    <Badge 
                      variant={patient.status === "ready" ? "default" : "secondary"}
                      className={patient.status === "ready" ? "bg-success text-white" : ""}
                    >
                      {patient.status === "ready" ? "Ready" : 
                       patient.status === "waiting" ? `Wait: ${patient.waitTime}` :
                       "Scheduled"}
                    </Badge>
                  </div>
                  {patient.status === "ready" && (
                    <Button 
                      size="sm" 
                      className="bg-gradient-primary"
                      onClick={() => handleCallPatient(patient.id)}
                    >
                      Call Patient
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Completed Today */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-success" />
            <span>Completed Today</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {completedToday.map((patient, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gradient-card rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-success" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{patient.name}</h4>
                    <p className="text-xs text-muted-foreground">{patient.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-xs ${i < patient.satisfaction ? 'text-warning' : 'text-muted-foreground'}`}>
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">8</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning">{waitingPatients.length}</div>
              <div className="text-xs text-muted-foreground">Remaining</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}