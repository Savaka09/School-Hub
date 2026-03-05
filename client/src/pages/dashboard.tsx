import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profiles";
import { useDashboardStats } from "@/hooks/use-dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, GraduationCap, Building, Wallet, Calendar, Bell } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { name: 'Jan', students: 400, revenue: 2400 },
  { name: 'Feb', students: 430, revenue: 2600 },
  { name: 'Mar', students: 450, revenue: 2900 },
  { name: 'Apr', students: 480, revenue: 3100 },
  { name: 'May', students: 510, revenue: 3500 },
  { name: 'Jun', students: 550, revenue: 3800 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { data: profile, isLoading: isProfileLoading } = useProfile(user?.id || "");
  const { data: stats, isLoading: isStatsLoading } = useDashboardStats();

  const role = profile?.role || 'student';

  if (isProfileLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-[250px] rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold font-display tracking-tight">
            Welcome back, {user?.firstName || 'User'}
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Here's what's happening at your institution today.
          </p>
        </div>
        <div className="flex gap-3">
          <Card className="p-3 flex items-center gap-3 bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
            <Calendar className="h-5 w-5 opacity-80" />
            <span className="font-medium text-sm">October 24, 2024</span>
          </Card>
        </div>
      </div>

      {(role === 'admin' || role === 'staff') && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Students" 
              value={stats?.totalStudents || 1245} 
              icon={Users} 
              trend="+12% from last month" 
              trendUp={true} 
            />
            <StatCard 
              title="Active Classes" 
              value={stats?.totalClasses || 48} 
              icon={Building} 
              trend="+2 new this term" 
              trendUp={true} 
            />
            <StatCard 
              title="Faculty Members" 
              value={stats?.totalTeachers || 86} 
              icon={GraduationCap} 
              trend="Stable" 
              trendUp={true} 
            />
            <StatCard 
              title="Monthly Revenue" 
              value={`$${(stats?.totalRevenue || 124500).toLocaleString()}`} 
              icon={Wallet} 
              trend="+8% from last month" 
              trendUp={true} 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 shadow-sm border-border/50 hover-elevate">
              <CardHeader>
                <CardTitle className="font-display">Growth Overview</CardTitle>
                <CardDescription>Student enrollments and revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockChartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                      <Tooltip 
                        cursor={{fill: 'hsl(var(--muted))'}}
                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                      />
                      <Bar yAxisId="left" dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      <Bar yAxisId="right" dataKey="revenue" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50 hover-elevate">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Bell className="h-5 w-5 text-accent" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { title: "New Enrollment", desc: "Sarah Jenkins enrolled in Advanced Physics", time: "10 min ago" },
                    { title: "Payment Received", desc: "$1,200 received from John Doe", time: "1 hour ago" },
                    { title: "Grade Updated", desc: "Mr. Smith published Midterm results", time: "3 hours ago" },
                    { title: "System Update", desc: "Platform maintenance scheduled for Friday", time: "1 day ago" },
                  ].map((act, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== 3 && <div className="absolute left-2.5 top-7 bottom-[-24px] w-px bg-border"></div>}
                      <div className="h-5 w-5 rounded-full bg-primary/10 border-2 border-background z-10 flex-shrink-0 mt-1"></div>
                      <div>
                        <p className="text-sm font-bold text-foreground">{act.title}</p>
                        <p className="text-sm text-muted-foreground">{act.desc}</p>
                        <p className="text-xs text-muted-foreground/60 mt-1 font-medium">{act.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* Simplified view for students/teachers would go here */}
      {(role === 'student' || role === 'teacher') && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-sm hover-elevate">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Upcoming Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-muted-foreground text-sm py-4 text-center">No upcoming classes today.</div>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover-elevate">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Recent Grades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-muted-foreground text-sm py-4 text-center">Grades not published yet.</div>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover-elevate bg-primary text-primary-foreground border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-primary-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left px-4 py-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors text-sm font-medium">View Full Timetable</button>
              <button className="w-full text-left px-4 py-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors text-sm font-medium">Contact Administrator</button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, trendUp }: any) {
  return (
    <Card className="border-border/50 shadow-sm hover-elevate group overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 group-hover:scale-150 transition-all duration-500">
        <Icon className="h-24 w-24" />
      </div>
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-muted-foreground tracking-wide uppercase">{title}</p>
          <div className="h-10 w-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-display font-extrabold text-foreground tracking-tight">{value}</h3>
        </div>
        <p className={`text-xs mt-3 font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          {trend}
        </p>
      </CardContent>
    </Card>
  );
}
