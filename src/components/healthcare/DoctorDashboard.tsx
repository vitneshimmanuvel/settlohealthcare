import { useState } from "react";
import { Calendar, Users, Clock, FileText, AlertCircle, CheckCircle, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { PatientQueue } from "./PatientQueue";

export function DoctorDashboard() {
  const { toast } = useToast();
  const [todayStats, setTodayStats] = useState({
    totalPatients: 12,
    completed: 8,
    pending: 4,
    emergency: 1,
  });

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "Emma Wilson",
      time: "10:00 AM",
      type: "Follow-up",
      condition: "Hypertension",
      priority: "normal",
    },
    {
      id: 2,
      patient: "Michael Brown",
      time: "10:30 AM",
      type: "New Patient",
      condition: "Chest Pain",
      priority: "urgent",
    },
    {
      id: 3,
      patient: "Sarah Davis",
      time: "11:00 AM",
      type: "Routine Checkup",
      condition: "Annual Physical",
      priority: "normal",
    },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, task: "Review lab results for John Smith", priority: "high", due: "Today", completed: false },
    { id: 2, task: "Prescription renewal for Mary Johnson", priority: "medium", due: "Today", completed: false },
    { id: 3, task: "Follow-up call with Robert Wilson", priority: "low", due: "Tomorrow", completed: false },
  ]);

  const handleNewPatient = () => {
    toast({
      title: "New Patient",
      description: "Opening new patient registration form...",
    });
  };

  const handleViewCalendar = () => {
    toast({
      title: "Calendar View",
      description: "Opening your appointment calendar...",
    });
  };

  const handlePatientRecords = () => {
    toast({
      title: "Patient Records",
      description: "Accessing patient records database...",
    });
  };

  const handleStartVisit = (appointmentId: number) => {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
      setTodayStats(prev => ({
        ...prev,
        completed: prev.completed + 1,
        pending: prev.pending - 1,
      }));
      setAppointments(prev => prev.filter(a => a.id !== appointmentId));
      toast({
        title: "Visit Started",
        description: `Starting visit with ${appointment.patient}...`,
      });
    }
  };

  const handleCompleteTask = (taskId: number) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setTasks(prev => 
        prev.map(t => 
          t.id === taskId ? { ...t, completed: true } : t
        )
      );
      toast({
        title: "Task Completed",
        description: `"${task.task}" has been marked as completed.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Quick Stats */}
      <div className="bg-gradient-card rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Good morning, Dr. Johnson</h2>
            <p className="text-muted-foreground">Today's Schedule & Patient Overview</p>
          </div>
          <div className="flex space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{todayStats.totalPatients}</div>
              <div className="text-sm text-muted-foreground">Total Patients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{todayStats.completed}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">{todayStats.pending}</div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <Button 
            className="bg-gradient-primary hover:shadow-hover transition-all"
            onClick={handleNewPatient}
          >
            <User className="h-4 w-4 mr-2" />
            New Patient
          </Button>
          <Button 
            variant="outline"
            onClick={handleViewCalendar}
          >
            <Calendar className="h-4 w-4 mr-2" />
            View Calendar
          </Button>
          <Button 
            variant="outline"
            onClick={handlePatientRecords}
          >
            <FileText className="h-4 w-4 mr-2" />
            Patient Records
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Patient Queue & Appointments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Queue */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Today's Patient Queue</span>
                {todayStats.emergency > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {todayStats.emergency} Emergency
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-gradient-card rounded-lg border hover:shadow-hover transition-all">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{appointment.patient}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.condition}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{appointment.time}</span>
                          <Badge 
                            variant={appointment.priority === "urgent" ? "destructive" : "secondary"}
                            className={appointment.priority === "urgent" ? "" : "bg-secondary"}
                          >
                            {appointment.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {appointment.priority === "urgent" && (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      )}
                      <Button 
                        size="sm" 
                        className="bg-gradient-primary"
                        onClick={() => handleStartVisit(appointment.id)}
                      >
                        Start Visit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary" />
                <span>Pending Tasks</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 bg-gradient-card rounded-lg border">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        task.priority === "high" ? "bg-destructive" :
                        task.priority === "medium" ? "bg-warning" : "bg-success"
                      }`} />
                      <div>
                      <p className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {task.task}
                      </p>
                        <p className="text-sm text-muted-foreground">Due: {task.due}</p>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleCompleteTask(task.id)}
                      disabled={task.completed}
                    >
                      <CheckCircle className={`h-4 w-4 ${task.completed ? 'text-success' : ''}`} />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Patient Queue Component */}
        <div>
          <PatientQueue />
        </div>
      </div>
    </div>
  );
}