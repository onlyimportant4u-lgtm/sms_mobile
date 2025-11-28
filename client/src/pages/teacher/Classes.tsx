import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_TEACHER_CLASSES } from "@/lib/mockData";
import { Users, Clock, ChevronRight, MoreVertical, CheckSquare } from "lucide-react";

export default function TeacherClasses() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="My Classes" subtitle="Manage schedule & attendance" showProfile={false} />

      <div className="px-4 mt-4 space-y-4">
        {MOCK_TEACHER_CLASSES.map((cls, idx) => (
          <motion.div
            key={cls.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="border-none shadow-sm overflow-hidden">
              <div className={`h-2 w-full ${cls.attendanceTaken ? 'bg-green-500' : 'bg-orange-500'}`} />
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{cls.grade}</h3>
                    <p className="text-slate-500 font-medium text-sm">{cls.subject}</p>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical size={20} />
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                    <Clock size={16} />
                    <span>{cls.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                    <Users size={16} />
                    <span>{cls.students} Students</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className={`flex-1 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors ${
                    cls.attendanceTaken 
                      ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" 
                      : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200 dark:shadow-none"
                  }`}>
                    <CheckSquare size={18} />
                    {cls.attendanceTaken ? "Attendance Done" : "Mark Attendance"}
                  </button>
                  <button className="px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <BottomNav role="teacher" />
    </div>
  );
}