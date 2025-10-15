import { useState } from "react";
import { BarChart3, Users, Calendar, DollarSign, TrendingUp, Activity, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function AdminDashboard() {
  const { toast } = useToast();
  
  const hospitalStats = {
    totalPatients: 1247,
    todayAppointments: 89,
    monthlyRevenue: 245000,
    occupancyRate: 78,
    doctorsOnDuty: 24,
    nursingStaff: 45,
  };

  const recentActivities = [
    { id: 1, action: "New patient registration", user: "John Smith", time: "2 minutes ago", type: "patient" },
    { id: 2, action: "Lab report generated", user: "Dr. Wilson", time: "15 minutes ago", type: "lab" },
    { id: 3, action: "Appointment scheduled", user: "Sarah Johnson", time: "1 hour ago", type: "appointment" },
    { id: 4, action: "Prescription filled", user: "Pharmacy Dept", time: "2 hours ago", type: "pharmacy" },
  ];

  const departmentPerformance = [
    { name: "Cardiology", patients: 156, revenue: 45000, satisfaction: 4.8 },
    { name: "Emergency", patients: 203, revenue: 67000, satisfaction: 4.2 },
    { name: "Orthopedics", patients: 134, revenue: 38000, satisfaction: 4.6 },
    { name: "Pediatrics", patients: 189, revenue: 52000, satisfaction: 4.9 },
  ];

  const handleManageStaff = () => {
    toast({
      title: "Staff Management",
      description: "Opening staff management portal...",
    });
  };

  const handleViewAppointments = () => {
    toast({
      title: "All Appointments",
      description: "Loading comprehensive appointment view...",
    });
  };

  const handleGenerateReports = () => {
    toast({
      title: "Report Generation",
      description: "Generating hospital performance reports...",
    });
  };

  const handleSystemSettings = () => {
    toast({
      title: "System Settings",
      description: "Opening hospital system configuration...",
    });
  };

  return (
    <div className="space-y-6">
      {/* Hospital Overview */}
      <div className="bg-gradient-card rounded-lg p-6 shadow-card">
        <h2 className="text-2xl font-bold text-foreground mb-2">Hospital Analytics Dashboard</h2>
        <p className="text-muted-foreground">Real-time insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <div className="text-2xl font-bold">{hospitalStats.totalPatients}</div>
                <div className="text-xs text-success flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-accent-foreground" />
              <div>
                <div className="text-2xl font-bold">{hospitalStats.todayAppointments}</div>
                <div className="text-xs text-muted-foreground">+5 emergency</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-success" />
              <div>
                <div className="text-2xl font-bold">${hospitalStats.monthlyRevenue.toLocaleString()}</div>
                <div className="text-xs text-success flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +18% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Activity className="h-8 w-8 text-warning" />
              <div>
                <div className="text-2xl font-bold">{hospitalStats.occupancyRate}%</div>
                <div className="text-xs text-muted-foreground">156/200 beds</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Doctors on Duty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <div className="text-2xl font-bold">{hospitalStats.doctorsOnDuty}</div>
                <div className="text-xs text-success">All departments covered</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-hover transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Nursing Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-accent-foreground" />
              <div>
                <div className="text-2xl font-bold">{hospitalStats.nursingStaff}</div>
                <div className="text-xs text-muted-foreground">3 shifts covered</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Performance */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span>Department Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentPerformance.map((dept) => (
                <div key={dept.name} className="p-4 bg-gradient-card rounded-lg border">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">{dept.name}</h4>
                    <Badge variant="secondary">{dept.satisfaction} ⭐</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Patients: </span>
                      <span className="font-medium">{dept.patients}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Revenue: </span>
                      <span className="font-medium">${dept.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>Recent Activities</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gradient-card rounded-lg border">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === "patient" ? "bg-primary/10 text-primary" :
                    activity.type === "lab" ? "bg-accent/10 text-accent-foreground" :
                    activity.type === "appointment" ? "bg-secondary/50 text-secondary-foreground" :
                    "bg-warning/10 text-foreground"
                  }`}>
                    {activity.type === "patient" ? <Users className="h-5 w-5" /> :
                     activity.type === "lab" ? <FileText className="h-5 w-5" /> :
                     activity.type === "appointment" ? <Calendar className="h-5 w-5" /> :
                     <Activity className="h-5 w-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button 
              className="bg-gradient-primary hover:shadow-hover transition-all"
              onClick={handleManageStaff}
            >
              <Users className="h-4 w-4 mr-2" />
              Manage Staff
            </Button>
            <Button 
              variant="outline"
              onClick={handleViewAppointments}
            >
              <Calendar className="h-4 w-4 mr-2" />
              View All Appointments
            </Button>
            <Button 
              variant="outline"
              onClick={handleGenerateReports}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Reports
            </Button>
            <Button 
              variant="outline"
              onClick={handleSystemSettings}
            >
              <FileText className="h-4 w-4 mr-2" />
              System Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}