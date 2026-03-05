import { useClasses, useCreateClass } from "@/hooks/use-classes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, BookOpen } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertClassSchema } from "@shared/routes";

export default function ClassesPage() {
  const { data: classes, isLoading } = useClasses();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-extrabold text-foreground">Class Management</h1>
          <p className="text-muted-foreground mt-1">Manage academic classes, sections, and assignments.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <Plus className="h-4 w-4 mr-2" />
              New Class
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Create New Class</DialogTitle>
            </DialogHeader>
            <AddClassForm onSuccess={() => setIsAddOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-border/50 shadow-sm overflow-hidden rounded-2xl">
        <div className="p-4 border-b border-border/50 bg-secondary/20 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search classes..." 
              className="pl-10 bg-background rounded-xl border-border/50 focus-visible:ring-primary/20"
            />
          </div>
        </div>
        
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-secondary/10">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-foreground">Class Name</TableHead>
                <TableHead className="font-semibold text-foreground">Grade Level</TableHead>
                <TableHead className="font-semibold text-foreground">Academic Year</TableHead>
                <TableHead className="font-semibold text-foreground">Teacher ID</TableHead>
                <TableHead className="text-right font-semibold text-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                [1,2,3].map(i => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-8 ml-auto rounded-md" /></TableCell>
                  </TableRow>
                ))
              ) : classes?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-48 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <BookOpen className="h-10 w-10 text-muted-foreground/30 mb-3" />
                      <p>No classes found. Create one to get started.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                classes?.map((cls) => (
                  <TableRow key={cls.id} className="group hover:bg-secondary/10 transition-colors">
                    <TableCell className="font-medium">{cls.name}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        Grade {cls.gradeLevel}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{cls.academicYear}</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-sm">{cls.teacherId || 'Unassigned'}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function AddClassForm({ onSuccess }: { onSuccess: () => void }) {
  const createClass = useCreateClass();
  
  const form = useForm<z.infer<typeof insertClassSchema>>({
    resolver: zodResolver(insertClassSchema),
    defaultValues: {
      name: "",
      gradeLevel: "",
      academicYear: new Date().getFullYear().toString() + "-" + (new Date().getFullYear() + 1).toString(),
      teacherId: "",
    }
  });

  function onSubmit(data: z.infer<typeof insertClassSchema>) {
    createClass.mutate(data, {
      onSuccess: () => {
        form.reset();
        onSuccess();
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground font-semibold">Class Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Mathematics 101" className="rounded-xl bg-secondary/10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="gradeLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground font-semibold">Grade Level</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. 10" className="rounded-xl bg-secondary/10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="academicYear"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground font-semibold">Academic Year</FormLabel>
                <FormControl>
                  <Input placeholder="2024-2025" className="rounded-xl bg-secondary/10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button 
          type="submit" 
          className="w-full rounded-xl py-6 text-base font-bold shadow-md hover:shadow-lg transition-all"
          disabled={createClass.isPending}
        >
          {createClass.isPending ? "Creating..." : "Save Class"}
        </Button>
      </form>
    </Form>
  );
}
