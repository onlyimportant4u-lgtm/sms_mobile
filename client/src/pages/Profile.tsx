import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { logout } from "@/lib/auth";
import { 
  User, 
  Settings, 
  LogOut, 
  CreditCard, 
  Bell, 
  Shield, 
  ChevronRight,
  Bus,
  Mail,
  Phone
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string | null;
  phone: string | null;
}

interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  avatar: string | null;
}

interface Fee {
  id: string;
  amount: number;
  paid: number;
  status: string;
}

export default function ProfilePage({ role }: { role: "parent" | "teacher" | "admin" }) {
  const [, setLocation] = useLocation();
  
  const { data: user } = useQuery<{ user: UserData }>({
    queryKey: ["/api/auth/me"],
    queryFn: async () => {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    },
  });

  const { data: students = [] } = useQuery<Student[]>({
    queryKey: ["/api/students"],
    queryFn: async () => {
      const res = await fetch("/api/students", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json();
    },
    enabled: role === "parent",
  });

  const { data: fees = [] } = useQuery<Fee[]>({
    queryKey: ["/api/students", students[0]?.id, "fees"],
    queryFn: async () => {
      if (!students[0]?.id) return [];
      const res = await fetch(`/api/students/${students[0].id}/fees`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch fees");
      return res.json();
    },
    enabled: role === "parent" && students.length > 0,
  });

  const pendingFees = fees.filter(f => f.status === "pending");
  const totalPending = pendingFees.reduce((sum, f) => sum + (f.amount - (f.paid || 0)), 0);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      setLocation("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const getRoleLabel = () => {
    switch (role) {
      case "parent": return `Parent of ${students[0]?.name || "Student"}`;
      case "teacher": return "Senior Teacher";
      case "admin": return "School Administrator";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <div className="bg-indigo-600 pt-12 pb-24 px-6 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="relative z-10 flex flex-col items-center text-white">
          <Avatar className="h-24 w-24 border-4 border-white/20 shadow-xl mb-4">
            <AvatarImage src={user?.user.avatar || undefined} />
            <AvatarFallback className="bg-indigo-700 text-white text-2xl font-bold">
              {user?.user.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">{user?.user.name || "User"}</h2>
          <p className="text-indigo-100 opacity-80 font-medium">{getRoleLabel()}</p>
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-20 space-y-6">
        {/* User Info Card */}
        <Card className="border-none shadow-lg">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="font-medium text-slate-900 dark:text-white">{user?.user.email}</p>
              </div>
            </div>
            {user?.user.phone && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user?.user.phone}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {role === 'parent' && (
          <Card className="border-none shadow-lg">
            <CardContent className="p-0 divide-y divide-slate-100 dark:divide-slate-800">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Fee Status</p>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      ${totalPending > 0 ? totalPending : 0} pending
                    </h4>
                  </div>
                </div>
                {totalPending > 0 && (
                  <Badge className="bg-orange-500 hover:bg-orange-600">Pay Now</Badge>
                )}
              </div>
              <Link href="/parent/transport">
                <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                      <Bus size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Transport</p>
                      <h4 className="font-bold text-slate-900 dark:text-white">Track School Bus</h4>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </div>
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white px-2">Settings</h3>
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            <SettingLink icon={User} label="Personal Information" href={`/${role}/settings`} />
            <SettingLink icon={Bell} label="Notifications" href={`/${role}/notifications`} />
            <SettingLink icon={Shield} label="Privacy & Security" href="#" />
            <SettingLink icon={Settings} label="App Preferences" href={`/${role}/settings`} />
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full py-4 bg-red-50 dark:bg-red-900/10 text-red-600 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>

      {role === "admin" ? <BottomNavAdmin /> : <BottomNav role={role} />}
    </div>
  );
}

function SettingLink({ icon: Icon, label, href }: { icon: any; label: string; href: string }) {
  return (
    <Link href={href}>
      <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0">
        <div className="flex items-center gap-3">
          <Icon size={20} className="text-slate-400" />
          <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        </div>
        <ChevronRight size={18} className="text-slate-300" />
      </button>
    </Link>
  );
}
