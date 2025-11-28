import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_STUDENT } from "@/lib/mockData";

import { Link, useLocation } from "wouter";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showProfile?: boolean;
}

export function Header({ title, subtitle, showProfile = true }: HeaderProps) {
  const [location] = useLocation();
  const role = location.startsWith('/teacher') ? 'teacher' : 'parent';

  return (
    <header className="flex items-center justify-between px-6 py-5 bg-white dark:bg-slate-900 sticky top-0 z-40 safe-area-top">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">{subtitle}</p>}
      </div>
      
      {showProfile && (
        <div className="flex items-center gap-4">
          <Link href={`/${role}/notifications`}>
            <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell size={22} className="text-slate-600 dark:text-slate-300" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
          </Link>
          <Avatar className="h-9 w-9 border-2 border-white dark:border-slate-800 shadow-sm">
            <AvatarImage src={MOCK_STUDENT.avatar} />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>
        </div>
      )}
    </header>
  );
}