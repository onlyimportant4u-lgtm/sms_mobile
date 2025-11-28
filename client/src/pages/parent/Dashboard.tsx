import { motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { 
  Calendar, 
  ArrowRight,
  FileText,
  TrendingUp,
  Clock,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  avatar: string | null;
}

interface Attendance {
  id: string;
  date: string;
  status: string;
}

interface Fee {
  amount: number;
  paid: number;
  dueDate: string;
  status: string;
}

interface Event {
  id: string;
  title: string;
  date: string;
  type: string;
}

export default function ParentDashboard() {
  const { data: students = [], isLoading: studentsLoading } = useQuery<Student[]>({
    queryKey: ["/api/students"],
    queryFn: async () => {
      const res = await fetch("/api/students", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json();
    },
  });

  const student = students[0];

  const { data: attendance = [] } = useQuery<Attendance[]>({
    queryKey: ["/api/students", student?.id, "attendance"],
    queryFn: async () => {
      if (!student?.id) return [];
      const res = await fetch(`/api/students/${student.id}/attendance`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch attendance");
      return res.json();
    },
    enabled: !!student?.id,
  });

  const { data: fees = [] } = useQuery<Fee[]>({
    queryKey: ["/api/students", student?.id, "fees"],
    queryFn: async () => {
      if (!student?.id) return [];
      const res = await fetch(`/api/students/${student.id}/fees`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch fees");
      return res.json();
    },
    enabled: !!student?.id,
  });

  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
    queryFn: async () => {
      const res = await fetch("/api/events", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch events");
      return res.json();
    },
  });

  const { data: announcements = [] } = useQuery<any[]>({
    queryKey: ["/api/announcements"],
    queryFn: async () => {
      const res = await fetch("/api/announcements", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch announcements");
      return res.json();
    },
  });

  const attendancePercentage = attendance.length > 0
    ? Math.round((attendance.filter(a => a.status === "present").length / attendance.length) * 100)
    : 0;

  const pendingFee = fees.find(f => f.status === "pending");
  const pendingAmount = pendingFee ? pendingFee.amount - (pendingFee.paid || 0) : 0;

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header 
        title={studentsLoading ? "Loading..." : `Hi, ${student?.name?.split(' ')[0] || 'Parent'}`} 
        subtitle="Here's what's happening today" 
      />

      <div className="px-6 space-y-6">
        
        {/* Attendance Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="overflow-hidden border-none shadow-lg bg-gradient-to-br from-indigo-600 to-indigo-700 text-white">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-indigo-100 text-sm font-medium mb-1">Overall Attendance</p>
                  {studentsLoading ? (
                    <Skeleton className="h-9 w-20 bg-indigo-500" />
                  ) : (
                    <h3 className="text-3xl font-bold">{attendancePercentage}%</h3>
                  )}
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <TrendingUp className="text-white" size={20} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-indigo-100/80">
                  <span>Target: 90%</span>
                  <span>{attendancePercentage >= 90 ? "Excellent" : attendancePercentage >= 75 ? "Good" : "Needs Improvement"}</span>
                </div>
                <Progress value={attendancePercentage} className="h-2 bg-indigo-900/30 [&>div]:bg-white" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/parent/academics">
            <QuickCard icon={BookOpen} label="Academics" color="bg-blue-500" />
          </Link>
          <Link href="/parent/results">
            <QuickCard icon={FileText} label="Results" color="bg-green-500" />
          </Link>
        </div>

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Upcoming Events</h3>
              <button className="text-primary text-sm font-semibold">View All</button>
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((event, idx) => (
                <motion.div 
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                >
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs leading-none shrink-0 mr-4 border border-indigo-100 dark:border-indigo-800">
                        <span>{new Date(event.date).getDate()}</span>
                        <span className="text-[10px] opacity-70">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 dark:text-white">{event.title}</h4>
                        <p className="text-xs text-slate-500 capitalize">{event.type}</p>
                      </div>
                      <EventTypeBadge type={event.type} />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Announcements */}
        {announcements.length > 0 && (
          <section>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Latest Announcements</h3>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
              {announcements.slice(0, 2).map((announcement) => (
                <div key={announcement.id} className="flex items-start pb-4 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                  <div className={cn(
                    "p-2 rounded-lg mr-3",
                    announcement.priority === "high" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                  )}>
                    <Calendar size={18} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{announcement.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{announcement.content}</p>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-primary transition-colors flex items-center justify-center">
                View all announcements <ArrowRight size={12} className="ml-1" />
              </button>
            </div>
          </section>
        )}

        {/* Fee Status Mini Widget */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-5 text-white flex justify-between items-center shadow-xl"
        >
          <div>
            <p className="text-xs text-slate-400 mb-1">Next Fee Due</p>
            <h4 className="font-bold text-lg">
              {pendingFee ? new Date(pendingFee.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "All Paid"}
            </h4>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 mb-1">Amount</p>
            <h4 className="font-bold text-lg text-orange-400">${pendingAmount}</h4>
          </div>
        </motion.div>
      </div>

      <BottomNav role="parent" />
    </div>
  );
}

function QuickCard({ icon: Icon, label, color }: { icon: any; label: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${color} p-4 rounded-2xl text-white shadow-lg flex items-center gap-3 cursor-pointer`}
    >
      <div className="bg-white/20 p-2 rounded-full">
        <Icon size={20} />
      </div>
      <span className="font-bold">{label}</span>
    </motion.div>
  );
}

function EventTypeBadge({ type }: { type: string }) {
  const styles: Record<string, string> = {
    meeting: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    event: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    holiday: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    exam: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };
  
  return (
    <div className={cn("px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider", styles[type] || styles.event)}>
      {type}
    </div>
  );
}
