import { Link, useLocation } from "wouter";
import { Home, BookOpen, MessageSquare, User, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav({ role }: { role: "parent" | "teacher" }) {
  const [location] = useLocation();

  const parentLinks = [
    { href: "/parent", icon: Home, label: "Home" },
    { href: "/parent/academics", icon: BookOpen, label: "Academics" },
    { href: "/parent/messages", icon: MessageSquare, label: "Messages" },
    { href: "/parent/profile", icon: User, label: "Profile" },
  ];

  const teacherLinks = [
    { href: "/teacher", icon: LayoutDashboard, label: "Dash" },
    { href: "/teacher/classes", icon: BookOpen, label: "Classes" },
    { href: "/teacher/messages", icon: MessageSquare, label: "Messages" },
    { href: "/teacher/profile", icon: User, label: "Profile" },
  ];

  const links = role === "parent" ? parentLinks : teacherLinks;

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
              <link.icon size={22} className={cn("transition-transform", isActive && "scale-110")} />
              <span className="text-[10px] tracking-tight">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
