import { useState } from "react";
import { motion } from "framer-motion";
import { User, GraduationCap, Shield, Mail, Lock, ArrowRight, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import logo from "@assets/generated_images/modern_abstract_school_logo_with_graduation_cap_and_book.png";
import heroBg from "@assets/generated_images/diverse_students_studying_in_a_modern_classroom.png";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<"parent" | "teacher" | "admin" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedRole) return;

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!response.ok) {
        toast.error("Invalid credentials. Please try again.");
        return;
      }

      const data = await response.json();
      toast.success(`Welcome back, ${data.user.name}!`);
      
      setTimeout(() => {
        if (data.user.role === "parent") setLocation("/parent");
        if (data.user.role === "teacher") setLocation("/teacher");
        if (data.user.role === "admin") setLocation("/admin");
      }, 1000);
    } catch (error) {
      toast.error("Login failed. Please try again.");
    }
  };

  const prefillDemo = () => {
    if (!selectedRole) return;
    const demoCreds = {
      parent: { email: "parent@school.com", password: "password123" },
      teacher: { email: "teacher@school.com", password: "password123" },
      admin: { email: "admin@school.com", password: "password123" }
    };
    setEmail(demoCreds[selectedRole].email);
    setPassword(demoCreds[selectedRole].password);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Hero Background */}
      <div className="absolute top-0 left-0 w-full h-[45vh] bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90 z-10" />
        <img 
          src={heroBg} 
          alt="Students learning" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* Content Container */}
      <div className="flex-1 flex flex-col z-20 px-6 pt-20 pb-10">
        {/* Logo & Branding */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-8"
        >
          <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-6 p-3">
            <img src={logo} alt="EduConnect Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">EduConnect</h1>
          <p className="text-slate-300 text-sm font-medium">Empowering School Communities</p>
        </motion.div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl p-8 flex-1 flex flex-col justify-center relative"
        >
          {!selectedRole ? (
            <>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
                Who are you?
              </h2>

              <div className="space-y-4">
                <RoleButton 
                  icon={User} 
                  label="I am a Parent" 
                  subLabel="Track your child's progress"
                  onClick={() => setSelectedRole("parent")}
                  color="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                />
                <RoleButton 
                  icon={GraduationCap} 
                  label="I am a Teacher" 
                  subLabel="Manage classes & exams"
                  onClick={() => setSelectedRole("teacher")}
                  color="bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400"
                />
                <RoleButton 
                  icon={Shield} 
                  label="I am an Admin" 
                  subLabel="School administration"
                  onClick={() => setSelectedRole("admin")}
                  color="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                />
              </div>
            </>
          ) : (
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleLogin}
              className="flex flex-col h-full"
            >
              <button 
                type="button"
                onClick={() => {
                  setSelectedRole(null);
                  setEmail("");
                  setPassword("");
                }}
                className="absolute top-6 left-6 p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>

              <div className="text-center mb-8 mt-2">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 capitalize">
                  {selectedRole} Login
                </h2>
                <p className="text-sm text-slate-500">Please sign in to continue</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input 
                      type="email" 
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-11 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input 
                      type="password" 
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-11 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl mb-6 border border-blue-100 dark:border-blue-900/30">
                <p className="text-xs text-blue-800 dark:text-blue-300 font-medium text-center mb-2">
                  Demo Credentials:
                </p>
                <div className="flex justify-between items-center text-xs text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 p-2 rounded-lg border border-blue-100 dark:border-blue-900/30 cursor-pointer hover:bg-blue-50 transition-colors" onClick={prefillDemo}>
                  <span>{selectedRole}@school.com / password123</span>
                  <span className="font-bold">Tap to Fill</span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-auto"
              >
                Sign In <ArrowRight size={18} />
              </button>
            </motion.form>
          )}

          <div className="mt-auto pt-6 text-center">
            <p className="text-xs text-slate-400">
              By continuing, you agree to our Terms of Service
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function RoleButton({ icon: Icon, label, subLabel, onClick, color }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full flex items-center p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-900/50 hover:shadow-md transition-all group text-left"
    >
      <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center mr-4 shrink-0`}>
        <Icon size={24} />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white">{label}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subLabel}</p>
      </div>
      <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
        →
      </div>
    </motion.button>
  );
}