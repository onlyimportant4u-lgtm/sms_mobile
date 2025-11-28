import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, Megaphone, MessageSquare, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNavAdmin() {
  const [location] = useLocation();

  const links = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/staff", icon: Users, label: "Staff" },
    { href: "/admin/messages", icon: MessageSquare, label: "Messages" },
    { href: "/admin/announcements", icon: Megaphone, label: "Announce" },
    { href: "/admin/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-[env(safe-area-inset-bottom)] z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href} className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200",
              isActive 
                ? "text-primary font-medium" 
                : "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
            )}>
              <link.icon size={20} className={cn("transition-transform", isActive && "scale-110")} />
              <span className="text-[9px] tracking-tight">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
