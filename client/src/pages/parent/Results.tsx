import { motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { 
  Trophy, 
  TrendingUp, 
  FileText, 
  Award,
  BarChart3
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Cell
} from "recharts";

interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  theoryMarks: number | null;
  practicalMarks: number | null;
  totalMarks: number | null;
  grade: string | null;
  rank: number | null;
  remarks: string | null;
}

interface Exam {
  id: string;
  name: string;
  type: string;
  subject: string;
  maxMarks: number;
  date: string;
}

export default function ResultsPage() {
  const { data: students = [] } = useQuery<any[]>({
    queryKey: ["/api/students"],
    queryFn: async () => {
      const res = await fetch("/api/students", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json();
    },
  });

  const studentId = students[0]?.id;

  const { data: results = [] } = useQuery<ExamResult[]>({
    queryKey: ["/api/students", studentId, "results"],
    queryFn: async () => {
      if (!studentId) return [];
      const res = await fetch(`/api/students/${studentId}/results`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch results");
      return res.json();
    },
    enabled: !!studentId,
  });

  const { data: exams = [] } = useQuery<Exam[]>({
    queryKey: ["/api/exams"],
    queryFn: async () => {
      const res = await fetch("/api/exams", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch exams");
      return res.json();
    },
  });

  const getExamDetails = (examId: string) => exams.find(e => e.id === examId);

  const getGradeColor = (grade: string | null) => {
    if (!grade) return "bg-slate-100 text-slate-600";
    if (grade.startsWith("A")) return "bg-green-100 text-green-600";
    if (grade.startsWith("B")) return "bg-blue-100 text-blue-600";
    if (grade.startsWith("C")) return "bg-yellow-100 text-yellow-600";
    if (grade.startsWith("D")) return "bg-orange-100 text-orange-600";
    return "bg-red-100 text-red-600";
  };

  const chartData = results.map(r => {
    const exam = getExamDetails(r.examId);
    return {
      name: exam?.subject?.substring(0, 3) || "N/A",
      marks: r.totalMarks || 0,
      maxMarks: exam?.maxMarks || 100,
      percentage: exam ? Math.round(((r.totalMarks || 0) / exam.maxMarks) * 100) : 0,
    };
  });

  const averagePercentage = chartData.length > 0
    ? Math.round(chartData.reduce((sum, d) => sum + d.percentage, 0) / chartData.length)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Results & Grades" subtitle="Academic performance" />

      <div className="px-6 space-y-6">
        {/* Performance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-none shadow-lg bg-gradient-to-br from-indigo-600 to-indigo-700 text-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-indigo-100 text-sm font-medium mb-1">Overall Performance</p>
                  <h3 className="text-4xl font-bold">{averagePercentage}%</h3>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Trophy className="text-white" size={24} />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-indigo-100">
                <TrendingUp size={16} />
                <span>Based on {results.length} exam{results.length !== 1 ? 's' : ''}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Chart */}
        {chartData.length > 0 && (
          <section>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4 flex items-center gap-2">
              <BarChart3 size={20} /> Performance Chart
            </h3>
            <Card className="border-none shadow-sm">
              <CardContent className="p-4">
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                      <Bar dataKey="percentage" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.percentage >= 75 ? "#22c55e" : entry.percentage >= 50 ? "#3b82f6" : "#ef4444"} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Results List */}
        <section>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Exam Results</h3>
          <div className="space-y-3">
            {results.map((result, idx) => {
              const exam = getExamDetails(result.examId);
              const percentage = exam ? Math.round(((result.totalMarks || 0) / exam.maxMarks) * 100) : 0;
              
              return (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            {exam?.name || "Exam"}
                          </h4>
                          <p className="text-xs text-slate-500">
                            {exam?.subject} | {exam?.date ? new Date(exam.date).toLocaleDateString() : ""}
                          </p>
                        </div>
                        <Badge className={`${getGradeColor(result.grade)} font-bold`}>
                          {result.grade || "N/A"}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Score</span>
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {result.totalMarks || 0} / {exam?.maxMarks || 100}
                          </span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>

                      {result.rank && (
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                          <Award size={16} className="text-yellow-500" />
                          <span className="text-sm text-slate-600 dark:text-slate-400">
                            Class Rank: <span className="font-bold">#{result.rank}</span>
                          </span>
                        </div>
                      )}

                      {result.remarks && (
                        <p className="text-xs text-slate-500 mt-2 italic">
                          "{result.remarks}"
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
            {results.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <FileText className="mx-auto mb-3 text-slate-300" size={40} />
                <p>No results available yet</p>
                <p className="text-sm">Results will appear here after exams are graded</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <BottomNav role="parent" />
    </div>
  );
}
