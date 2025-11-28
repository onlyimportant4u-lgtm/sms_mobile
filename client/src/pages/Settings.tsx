import { useState } from "react";
import { motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { 
  Moon, 
  Globe, 
  Bell, 
  Lock, 
  HelpCircle,
  ChevronRight,
  LogOut
} from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface SettingsProps {
  role: "parent" | "teacher" | "admin";
}

export default function SettingsPage({ role }: SettingsProps) {
  const [, setLocation] = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
  });

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      toast.success("Logged out successfully");
      setLocation("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
    toast.success(darkMode ? "Light mode enabled" : "Dark mode enabled");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Settings" subtitle="Customize your experience" />

      <div className="px-6 space-y-6">
        {/* Appearance */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
            Appearance
          </h3>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0 divide-y divide-slate-100 dark:divide-slate-800">
              <SettingItem
                icon={Moon}
                label="Dark Mode"
                description="Switch to dark theme"
                action={
                  <Switch
                    checked={darkMode}
                    onCheckedChange={toggleDarkMode}
                  />
                }
              />
              <SettingItem
                icon={Globe}
                label="Language"
                description="Choose your preferred language"
                action={
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-[120px] h-8 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                      <SelectItem value="hi">Hindi</SelectItem>
                      <SelectItem value="zh">Chinese</SelectItem>
                    </SelectContent>
                  </Select>
                }
              />
            </CardContent>
          </Card>
        </section>

        {/* Notifications */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
            Notifications
          </h3>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0 divide-y divide-slate-100 dark:divide-slate-800">
              <SettingItem
                icon={Bell}
                label="Push Notifications"
                description="Receive push notifications"
                action={
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                }
              />
              <SettingItem
                icon={Bell}
                label="Email Notifications"
                description="Receive email updates"
                action={
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                }
              />
              <SettingItem
                icon={Bell}
                label="SMS Notifications"
                description="Receive SMS alerts"
                action={
                  <Switch
                    checked={notifications.sms}
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                }
              />
            </CardContent>
          </Card>
        </section>

        {/* Account */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
            Account
          </h3>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0 divide-y divide-slate-100 dark:divide-slate-800">
              <SettingLink icon={Lock} label="Change Password" href="#" />
              <SettingLink icon={HelpCircle} label="Help & Support" href="#" />
            </CardContent>
          </Card>
        </section>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="destructive"
            className="w-full gap-2"
            onClick={handleLogout}
          >
            <LogOut size={18} /> Log Out
          </Button>
        </motion.div>

        {/* App Version */}
        <p className="text-center text-xs text-slate-400 py-4">
          EduConnect v1.0.0
        </p>
      </div>

      {role === "admin" ? <BottomNavAdmin /> : <BottomNav role={role} />}
    </div>
  );
}

function SettingItem({
  icon: Icon,
  label,
  description,
  action,
}: {
  icon: any;
  label: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center p-4">
      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mr-3">
        <Icon size={18} className="text-slate-600 dark:text-slate-400" />
      </div>
      <div className="flex-1">
        <h4 className="font-medium text-sm text-slate-900 dark:text-white">{label}</h4>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

function SettingLink({
  icon: Icon,
  label,
  href,
}: {
  icon: any;
  label: string;
  href: string;
}) {
  return (
    <button className="flex items-center p-4 w-full hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mr-3">
        <Icon size={18} className="text-slate-600 dark:text-slate-400" />
      </div>
      <div className="flex-1 text-left">
        <h4 className="font-medium text-sm text-slate-900 dark:text-white">{label}</h4>
      </div>
      <ChevronRight size={18} className="text-slate-400" />
    </button>
  );
}
