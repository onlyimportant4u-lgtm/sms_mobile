import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, BarChart3, Download } from "lucide-react";

export default function ParentAcademics() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Academics" subtitle="Performance & Schedule" />

      <div className="px-4 mt-4">
        <Tabs defaultValue="timetable" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-6 bg-white dark:bg-slate-900 p-1 rounded-xl shadow-sm">
            <TabsTrigger value="timetable" className="rounded-lg">Timetable</TabsTrigger>
            <TabsTrigger value="exams" className="rounded-lg">Exams</TabsTrigger>
            <TabsTrigger value="reports" className="rounded-lg">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="timetable" className="space-y-4">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day, index) => (
              <motion.div 
                key={day}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <h3 className="text-sm font-bold text-slate-500 mb-2 px-2">{day}</h3>
                <Card className="border-none shadow-sm mb-2">
                  <CardContent className="p-0">
                    {[1, 2, 3].map((slot) => (
                      <div key={slot} className="flex p-4 border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <div className="w-16 text-xs font-bold text-slate-400 flex flex-col justify-center">
                          <span>09:00</span>
                          <span>10:00</span>
                        </div>
                        <div className="flex-1 pl-4 border-l border-slate-100 dark:border-slate-800">
                          <h4 className="font-bold text-slate-900 dark:text-white">Mathematics</h4>
                          <p className="text-xs text-slate-500">Mr. Anderson • Room 101</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="exams" className="space-y-4">
            <Card className="bg-indigo-600 text-white border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-2">Upcoming</Badge>
                    <h3 className="text-xl font-bold">Mid-Term Examinations</h3>
                    <p className="text-indigo-100 text-sm opacity-90">Starts in 12 days</p>
                  </div>
                  <Calendar className="text-indigo-200" />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white px-2">Schedule</h3>
              {[
                { subject: "Mathematics", date: "Dec 10", time: "09:00 AM" },
                { subject: "Physics", date: "Dec 12", time: "09:00 AM" },
                { subject: "Chemistry", date: "Dec 14", time: "09:00 AM" },
              ].map((exam, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{exam.subject}</h4>
                    <p className="text-xs text-slate-500">{exam.date} • {exam.time}</p>
                  </div>
                  <Badge variant="outline">Theory</Badge>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-none shadow-sm bg-green-50 dark:bg-green-900/20">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center h-32">
                  <h3 className="text-3xl font-bold text-green-600 dark:text-green-400">A</h3>
                  <p className="text-xs font-medium text-green-700 dark:text-green-300">Overall Grade</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-blue-50 dark:bg-blue-900/20">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center h-32">
                  <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400">92%</h3>
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-300">Attendance</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-3 px-2">Recent Reports</h3>
              {[
                { title: "Quarterly Assessment", date: "Oct 2025", grade: "A" },
                { title: "Annual Report 2024", date: "Mar 2024", grade: "A-" },
              ].map((report, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 p-2 rounded-lg text-indigo-600">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{report.title}</h4>
                      <p className="text-xs text-slate-500">{report.date}</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                    <Download size={18} className="text-slate-400" />
                  </button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav role="parent" />
    </div>
  );
}