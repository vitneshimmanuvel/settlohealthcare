import { useState } from "react";
import { User, Calendar, FileText, Users, BarChart3, Settings, Stethoscope, FlaskConical, Pill } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PatientDashboard } from "./PatientDashboard";
import { DoctorDashboard } from "./DoctorDashboard";
import { AdminDashboard } from "./AdminDashboard";

export type UserRole = "patient" | "doctor" | "admin" | "nurse" | "lab-tech" | "pharmacist";

interface DashboardLayoutProps {
  initialRole?: UserRole;
}

export function DashboardLayout({ initialRole = "doctor" }: DashboardLayoutProps) {
  const [currentRole, setCurrentRole] = useState<UserRole>(initialRole);

  const roleConfig = {
    patient: { 
      name: "Patient Portal", 
      icon: User, 
      color: "bg-accent text-accent-foreground",
      component: PatientDashboard 
    },
    doctor: { 
      name: "Doctor Dashboard", 
      icon: Stethoscope, 
      color: "bg-gradient-primary text-primary-foreground",
      component: DoctorDashboard 
    },
    admin: { 
      name: "Admin Panel", 
      icon: Settings, 
      color: "bg-muted text-muted-foreground",
      component: AdminDashboard 
    },
    nurse: { 
      name: "Nurse Station", 
      icon: Users, 
      color: "bg-secondary text-secondary-foreground",
      component: DoctorDashboard 
    },
    "lab-tech": { 
      name: "Lab Dashboard", 
      icon: FlaskConical, 
      color: "bg-accent text-accent-foreground",
      component: AdminDashboard 
    },
    pharmacist: { 
      name: "Pharmacy", 
      icon: Pill, 
      color: "bg-warning text-primary-foreground",
      component: AdminDashboard 
    },
  };

  const CurrentComponent = roleConfig[currentRole].component;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-header shadow-header border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Stethoscope className="h-8 w-8 text-primary-foreground" />
                <h1 className="text-2xl font-bold text-primary-foreground">Settlo HealthCRM</h1>
              </div>
              <Badge variant="secondary" className="bg-primary-light text-primary">
                {roleConfig[currentRole].name}
              </Badge>
            </div>
            
            {/* Role Switcher */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-primary-foreground/80">Switch Role:</span>
              <div className="flex space-x-1">
                {(Object.keys(roleConfig) as UserRole[]).map((role) => {
                  const config = roleConfig[role];
                  const Icon = config.icon;
                  return (
                    <Button
                      key={role}
                      variant={currentRole === role ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentRole(role)}
                      className={currentRole === role ? "bg-primary-foreground text-primary" : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {config.name.split(" ")[0]}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CurrentComponent />
      </main>
    </div>
  );
}