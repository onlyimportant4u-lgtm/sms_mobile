import { motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { 
  Users, 
  Clock, 
  Plus,
  FileText,
  CheckCircle
} from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

interface ClassData {
  id: string;
  name: string;
  subject: string;
  time: string;
  room: string | null;
}

interface UserData {
  user: {
    id: string;
    name: string;
  };
}

export default function TeacherDashboard() {
  const { data: userData } = useQuery<UserData>({
    queryKey: ["/api/auth/me"],
    queryFn: async () => {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    },
  });

  const { data: classes = [], isLoading: classesLoading } = useQuery<ClassData[]>({
    queryKey: ["/api/classes"],
    queryFn: async () => {
      const res = await fetch("/api/classes", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch classes");
      return res.json();
    },
  });

  const { data: exams = [] } = useQuery<any[]>({
    queryKey: ["/api/exams"],
    queryFn: async () => {
      const res = await fetch("/api/exams", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch exams");
      return res.json();
    },
  });

  const upcomingExams = exams.filter(e => new Date(e.date) >= new Date()).slice(0, 2);

  const userName = userData?.user.name || "Teacher";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title={`Hello, ${userName.split(' ')[0]}`} subtitle={`You have ${classes.length} class${classes.length !== 1 ? 'es' : ''} today`} showProfile={true} />

      <div className="px-6 space-y-6">
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/teacher/classes">
            <ActionCard icon={Plus} label="New Assignment" color="bg-indigo-600" />
          </Link>
          <Link href="/teacher/exams">
            <ActionCard icon={FileText} label="Manage Exams" color="bg-orange-500" />
          </Link>
        </div>

        {/* Next Class Card */}
        {classes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-3">Up Next</h3>
            <Card className="border-none shadow-lg bg-white dark:bg-slate-900 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-500" />
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{classes[0].name}</h2>
                    <p className="text-slate-500 font-medium">{classes[0].subject} {classes[0].room ? `• ${classes[0].room}` : ''}</p>
                  </div>
                  <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200">
                    {classes[0].time}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>32 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>45 Mins</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                  <button className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
                    Start Class
                  </button>
                  <button className="px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    View Plan
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Timeline */}
        <section>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Today's Schedule</h3>
          {classesLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <div className="relative pl-4 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
              {classes.map((cls, idx) => (
                <div key={cls.id} className="relative">
                  <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-950 ${idx === 0 ? 'bg-orange-500' : 'bg-slate-300'}`} />
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-bold text-slate-900 dark:text-white">{cls.name}</h4>
                      <span className="text-xs font-bold text-slate-400">{cls.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">{cls.subject} {cls.room ? `• ${cls.room}` : ''}</p>
                    <button className="text-indigo-600 text-xs font-bold hover:underline flex items-center gap-1">
                      <Users size={12} /> Mark Attendance
                    </button>
                  </div>
                </div>
              ))}
              {classes.length === 0 && (
                <p className="text-slate-500 text-center py-8">No classes scheduled for today</p>
              )}
            </div>
          )}
        </section>

        {/* Upcoming Exams */}
        {upcomingExams.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Upcoming Exams</h3>
              <Link href="/teacher/exams">
                <button className="text-primary text-sm font-semibold">View All</button>
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingExams.map((exam, idx) => (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{exam.name}</h4>
                          <p className="text-xs text-slate-500">{exam.subject} • {new Date(exam.date).toLocaleDateString()}</p>
                        </div>
                        <Badge variant="outline" className="text-[10px]">{exam.type.replace('_', ' ')}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>

      <BottomNav role="teacher" />
    </div>
  );
}

function ActionCard({ icon: Icon, label, color }: { icon: any; label: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${color} p-4 rounded-2xl text-white shadow-lg hover:opacity-90 transition-opacity flex flex-col items-center justify-center text-center gap-2 h-28 cursor-pointer`}
    >
      <div className="bg-white/20 p-2 rounded-full">
        <Icon size={24} />
      </div>
      <span className="text-sm font-bold leading-tight">{label}</span>
    </motion.div>
  );
}
