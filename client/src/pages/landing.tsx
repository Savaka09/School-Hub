import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Users, BarChart3, ShieldCheck } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="container mx-auto px-6 h-20 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-foreground">AuraEdu</span>
        </div>
        <Button 
          onClick={() => window.location.href = '/api/login'}
          className="font-semibold px-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
          Sign In
        </Button>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary blur-3xl rounded-full mix-blend-multiply opacity-30 animate-pulse" />
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-semibold mb-8 border border-primary/10">
              <ShieldCheck className="h-4 w-4" />
              <span>Next-Generation School Management</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1] mb-8 text-balance">
              Empower your institution with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">intelligent</span> administration.
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              AuraEdu centralizes admissions, timetables, grading, and communication into one beautifully crafted, responsive platform. Designed for modern educators.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg rounded-full w-full sm:w-auto shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
                onClick={() => window.location.href = '/api/login'}
              >
                Get Started
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-lg rounded-full w-full sm:w-auto bg-background/50 backdrop-blur border-border hover:bg-accent/5 hover:text-accent-foreground transition-all duration-300"
              >
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-secondary/30 py-24 border-t border-border/50">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Users, title: "Unified Profiles", desc: "Manage students, teachers, and staff securely with role-based access control." },
                { icon: BarChart3, title: "Academic Analytics", desc: "Track grades, attendance, and financial metrics in real-time dashboards." },
                { icon: BookOpen, title: "Dynamic Timetables", desc: "Conflict-free scheduling system for classes, rooms, and subjects." }
              ].map((feat, i) => (
                <div key={i} className="bg-card p-8 rounded-3xl border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                  <div className="h-14 w-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feat.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-3">{feat.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
