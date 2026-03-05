import { 
  Home, 
  BookOpen, 
  Users, 
  CalendarDays, 
  MessageSquare, 
  CreditCard, 
  Settings,
  GraduationCap
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profiles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { data: profile } = useProfile(user?.id || "");

  const role = profile?.role || 'student';

  // Base navigation
  let navItems = [
    { title: "Dashboard", url: "/", icon: Home },
    { title: "Timetable", url: "/timetable", icon: CalendarDays },
    { title: "Messages", url: "/messages", icon: MessageSquare },
  ];

  // Role specific additions
  if (role === 'admin' || role === 'staff') {
    navItems.splice(1, 0, 
      { title: "Students", url: "/students", icon: Users },
      { title: "Classes", url: "/classes", icon: BookOpen },
      { title: "Payments", url: "/payments", icon: CreditCard }
    );
  } else if (role === 'teacher') {
    navItems.splice(1, 0, 
      { title: "My Classes", url: "/classes", icon: BookOpen },
      { title: "Grades", url: "/grades", icon: GraduationCap }
    );
  } else {
    // Student
    navItems.push(
      { title: "My Grades", url: "/grades", icon: GraduationCap },
      { title: "Fees", url: "/payments", icon: CreditCard }
    );
  }

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-border/50">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm leading-tight text-foreground">AuraEdu</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Management</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 mb-2">
            Main Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    tooltip={item.title}
                    className="group transition-all duration-200"
                  >
                    <Link href={item.url} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-primary/5 active:bg-primary/10 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-md">
                      <item.icon className="h-5 w-5 opacity-70 group-data-[active=true]:opacity-100 transition-opacity" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 mb-4 px-2">
          <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
            <AvatarImage src={user?.profileImageUrl || ""} />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">
              {user?.firstName?.[0] || user?.email?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate text-foreground">
              {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : user?.email}
            </span>
            <span className="text-xs text-muted-foreground capitalize font-medium">
              {role}
            </span>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 border-border/50 transition-colors"
          onClick={() => logout()}
        >
          <Settings className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
