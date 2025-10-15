import { useState } from "react";
import { User, Phone, Mail, Calendar, Heart, Activity, FileText, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function PatientProfile() {
  const { toast } = useToast();
  
  const patient = {
    name: "John Anderson",
    age: 42,
    bloodType: "A+",
    phone: "(555) 123-4567",
    email: "john.anderson@email.com",
    lastVisit: "2024-01-10",
    nextAppointment: "2024-01-15",
    primaryDoctor: "Dr. Sarah Johnson",
  };

  const vitals = [
    { label: "Blood Pressure", value: "120/80", status: "normal", icon: Heart },
    { label: "Heart Rate", value: "72 bpm", status: "normal", icon: Activity },
    { label: "Temperature", value: "98.6°F", status: "normal", icon: Activity },
    { label: "Weight", value: "175 lbs", status: "normal", icon: User },
  ];

  const allergies = ["Penicillin", "Shellfish"];
  const conditions = ["Hypertension", "Type 2 Diabetes"];
  const medications = ["Lisinopril 10mg", "Metformin 500mg"];

  const handleViewFullRecord = () => {
    toast({
      title: "Medical Records",
      description: "Opening comprehensive medical history...",
    });
  };

  const handleScheduleAppointment = () => {
    toast({
      title: "Schedule Appointment",
      description: "Opening appointment booking system...",
    });
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <User className="h-5 w-5 text-primary" />
          <span>Patient Profile</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Patient Info */}
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold">{patient.name}</h3>
          <p className="text-muted-foreground">Age {patient.age} • Blood Type {patient.bloodType}</p>
        </div>

        {/* Contact Info */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{patient.phone}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{patient.email}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Last visit: {patient.lastVisit}</span>
          </div>
        </div>

        {/* Vitals */}
        <div>
          <h4 className="font-semibold mb-3">Latest Vitals</h4>
          <div className="grid grid-cols-2 gap-3">
            {vitals.map((vital) => {
              const Icon = vital.icon;
              return (
                <div key={vital.label} className="p-3 bg-gradient-card rounded-lg border text-center">
                  <Icon className="h-5 w-5 text-primary mx-auto mb-1" />
                  <div className="text-sm font-medium">{vital.value}</div>
                  <div className="text-xs text-muted-foreground">{vital.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Medical Conditions */}
        <div>
          <h4 className="font-semibold mb-3">Medical Conditions</h4>
          <div className="space-y-2">
            {conditions.map((condition) => (
              <Badge key={condition} variant="secondary" className="mr-2 mb-2">
                {condition}
              </Badge>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div>
          <h4 className="font-semibold mb-3 flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <span>Allergies</span>
          </h4>
          <div className="space-y-2">
            {allergies.map((allergy) => (
              <Badge key={allergy} variant="destructive" className="mr-2 mb-2">
                {allergy}
              </Badge>
            ))}
          </div>
        </div>

        {/* Current Medications */}
        <div>
          <h4 className="font-semibold mb-3">Current Medications</h4>
          <div className="space-y-2">
            {medications.map((medication) => (
              <div key={medication} className="flex items-center justify-between p-2 bg-gradient-card rounded border">
                <span className="text-sm">{medication}</span>
                <Badge variant="outline" className="text-xs">Active</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button 
            className="w-full bg-gradient-primary hover:shadow-hover transition-all"
            onClick={handleViewFullRecord}
          >
            <FileText className="h-4 w-4 mr-2" />
            View Full Medical Record
          </Button>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={handleScheduleAppointment}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}