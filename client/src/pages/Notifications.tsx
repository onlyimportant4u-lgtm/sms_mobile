import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, CheckCircle2, Bus, Info, Bell, Megaphone, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

export default function NotificationsPage({ role }: { role: "parent" | "teacher" | "admin" }) {
  const queryClient = useQueryClient();

  const { data: notifications = [], isLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    queryFn: async () => {
      const res = await fetch("/api/notifications", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch notifications");
      return res.json();
    },
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/notifications/${id}/read`, {
        method: "PATCH",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to mark as read");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
  });

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "alert": return <AlertTriangle size={18} />;
      case "success": return <CheckCircle2 size={18} />;
      case "warning": return <Bus size={18} />;
      case "academic": return <Megaphone size={18} />;
      default: return <Info size={18} />;
    }
  };

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "alert": return "bg-red-500";
      case "success": return "bg-green-500";
      case "warning": return "bg-orange-500";
      default: return "bg-blue-500";
    }
  };

  const getIconStyles = (type: string) => {
    switch (type) {
      case "alert": return "bg-red-100 text-red-600 dark:bg-red-900/20";
      case "success": return "bg-green-100 text-green-600 dark:bg-green-900/20";
      case "warning": return "bg-orange-100 text-orange-600 dark:bg-orange-900/20";
      default: return "bg-blue-100 text-blue-600 dark:bg-blue-900/20";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Notifications" subtitle="Stay updated" showProfile={false} />

      <div className="px-4 mt-4 space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="border-none shadow-sm">
                <CardContent className="p-4 flex gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <Card className="border-none shadow-sm">
            <CardContent className="p-8 text-center text-slate-500">
              <Bell size={40} className="mx-auto mb-4 opacity-50" />
              <p>No notifications yet</p>
              <p className="text-sm text-slate-400 mt-1">You're all caught up!</p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notif, idx) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => !notif.read && markReadMutation.mutate(notif.id)}
            >
              <Card className={`border-none shadow-sm overflow-hidden cursor-pointer ${notif.read ? 'bg-white dark:bg-slate-900' : 'bg-blue-50 dark:bg-blue-900/10'}`}>
                <div className={`absolute left-0 top-0 w-1 h-full ${getTypeStyles(notif.type)}`} />
                <CardContent className="p-4 pl-5 flex gap-4">
                  <div className={`mt-1 p-2 rounded-full shrink-0 ${getIconStyles(notif.type)}`}>
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`font-bold text-sm ${notif.read ? 'text-slate-900 dark:text-white' : 'text-blue-900 dark:text-blue-100'}`}>
                        {notif.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{formatTime(notif.createdAt)}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {role === "admin" ? <BottomNavAdmin /> : <BottomNav role={role} />}
    </div>
  );
}
