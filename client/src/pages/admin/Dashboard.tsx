import { motion } from "framer-motion";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  DollarSign,
  TrendingUp,
  Bell,
  Calendar,
  ChevronRight,
  Megaphone
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface AdminStats {
  totalStudents: number;
  totalTeachers: number;
  totalParents: number;
  totalClasses: number;
  feeStats: {
    total: number;
    collected: number;
    pending: number;
    collectionRate: number;
  };
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  priority: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/stats", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json();
    },
  });

  const { data: announcements = [] } = useQuery<Announcement[]>({
    queryKey: ["/api/announcements"],
    queryFn: async () => {
      const res = await fetch("/api/announcements", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch announcements");
      return res.json();
    },
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Admin Dashboard" subtitle="School Overview" showProfile={true} />

      <div className="px-6 space-y-6">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard 
            icon={GraduationCap} 
            label="Students" 
            value={stats?.totalStudents} 
            color="bg-indigo-600" 
            loading={statsLoading}
          />
          <StatCard 
            icon={Users} 
            label="Teachers" 
            value={stats?.totalTeachers} 
            color="bg-orange-500" 
            loading={statsLoading}
          />
          <StatCard 
            icon={Users} 
            label="Parents" 
            value={stats?.totalParents} 
            color="bg-green-600" 
            loading={statsLoading}
          />
          <StatCard 
            icon={BookOpen} 
            label="Classes" 
            value={stats?.totalClasses} 
            color="bg-purple-600" 
            loading={statsLoading}
          />
        </div>

        {/* Fee Collection Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-none shadow-lg bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">Fee Collection</p>
                  <h3 className="text-3xl font-bold">
                    {statsLoading ? (
                      <Skeleton className="h-9 w-24 bg-slate-700" />
                    ) : (
                      `${stats?.feeStats.collectionRate}%`
                    )}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <DollarSign className="text-green-400" size={24} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-white/5 p-3 rounded-xl">
                  <p className="text-xs text-slate-400">Collected</p>
                  <p className="text-lg font-bold text-green-400">
                    ${stats?.feeStats.collected.toLocaleString() || 0}
                  </p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl">
                  <p className="text-xs text-slate-400">Pending</p>
                  <p className="text-lg font-bold text-orange-400">
                    ${stats?.feeStats.pending.toLocaleString() || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <section>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <QuickAction icon={Megaphone} label="New Announcement" href="/admin/announcements" color="bg-blue-500" />
            <QuickAction icon={Calendar} label="Add Event" href="/admin/events" color="bg-purple-500" />
            <QuickAction icon={Users} label="Manage Staff" href="/admin/staff" color="bg-green-500" />
            <QuickAction icon={GraduationCap} label="View Students" href="/admin/students" color="bg-orange-500" />
          </div>
        </section>

        {/* Recent Announcements */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Recent Announcements</h3>
            <button className="text-primary text-sm font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            {announcements.slice(0, 3).map((announcement, idx) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
              >
                <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <div className={`p-2 rounded-lg mr-3 ${
                        announcement.priority === "high" ? "bg-red-50 text-red-600" : 
                        announcement.priority === "urgent" ? "bg-orange-50 text-orange-600" :
                        "bg-blue-50 text-blue-600"
                      }`}>
                        <Bell size={16} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                            {announcement.title}
                          </h4>
                          {announcement.priority === "high" && (
                            <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                              High
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {announcement.content}
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-slate-400 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <BottomNavAdmin />
    </div>
  );
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  color, 
  loading 
}: { 
  icon: any; 
  label: string; 
  value?: number; 
  color: string;
  loading?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-4">
          <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-white mb-3`}>
            <Icon size={20} />
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mb-1" />
          ) : (
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
          )}
          <p className="text-xs text-slate-500 font-medium">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function QuickAction({ 
  icon: Icon, 
  label, 
  href, 
  color 
}: { 
  icon: any; 
  label: string; 
  href: string; 
  color: string;
}) {
  return (
    <button 
      className={`${color} p-4 rounded-2xl text-white shadow-lg hover:opacity-90 transition-all active:scale-[0.98] flex flex-col items-center justify-center text-center gap-2 h-24`}
      onClick={() => window.location.href = href}
    >
      <Icon size={22} />
      <span className="text-xs font-bold leading-tight">{label}</span>
    </button>
  );
}
