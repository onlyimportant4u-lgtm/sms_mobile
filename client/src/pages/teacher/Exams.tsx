import { useState } from "react";
import { motion } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Calendar, Clock, FileText, Users, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface Exam {
  id: string;
  name: string;
  type: string;
  subject: string;
  classId: string;
  date: string;
  startTime: string;
  endTime: string;
  maxMarks: number;
  passingMarks: number;
}

interface ClassData {
  id: string;
  name: string;
  subject: string;
}

export default function ExamsPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("unit_test");
  const [classId, setClassId] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("12:00");
  const [maxMarks, setMaxMarks] = useState("100");

  const queryClient = useQueryClient();

  const { data: classes = [] } = useQuery<ClassData[]>({
    queryKey: ["/api/classes"],
    queryFn: async () => {
      const res = await fetch("/api/classes", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch classes");
      return res.json();
    },
  });

  const { data: exams = [] } = useQuery<Exam[]>({
    queryKey: ["/api/exams"],
    queryFn: async () => {
      const res = await fetch("/api/exams", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch exams");
      return res.json();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/exams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create exam");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/exams"] });
      setIsOpen(false);
      resetForm();
      toast.success("Exam created successfully!");
    },
    onError: () => {
      toast.error("Failed to create exam");
    },
  });

  const resetForm = () => {
    setName("");
    setType("unit_test");
    setClassId("");
    setDate("");
    setStartTime("09:00");
    setEndTime("12:00");
    setMaxMarks("100");
  };

  const handleSubmit = () => {
    if (!name || !classId || !date) {
      toast.error("Please fill in all required fields");
      return;
    }
    const selectedClass = classes.find(c => c.id === classId);
    createMutation.mutate({
      name,
      type,
      subject: selectedClass?.subject || "",
      classId,
      date,
      startTime,
      endTime,
      maxMarks: parseInt(maxMarks),
      passingMarks: Math.floor(parseInt(maxMarks) * 0.35),
    });
  };

  const getTypeLabel = (t: string) => {
    switch (t) {
      case "quarterly": return "Quarterly";
      case "half_yearly": return "Half Yearly";
      case "annual": return "Annual";
      case "unit_test": return "Unit Test";
      default: return t;
    }
  };

  const getTypeColor = (t: string) => {
    switch (t) {
      case "quarterly": return "bg-blue-100 text-blue-600";
      case "half_yearly": return "bg-purple-100 text-purple-600";
      case "annual": return "bg-red-100 text-red-600";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Examinations" subtitle="Manage exams and results" />

      <div className="px-6 space-y-6">
        {/* Create Button */}
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="w-full gap-2">
              <Plus size={18} /> Schedule New Exam
            </Button>
          </DialogTrigger>
          <DialogContent className="mx-4 max-w-[calc(100%-2rem)]">
            <DialogHeader>
              <DialogTitle>Schedule Exam</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Exam Name</label>
                <Input
                  placeholder="e.g., Unit Test 3 - Physics"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Type</label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unit_test">Unit Test</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="half_yearly">Half Yearly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Class</label>
                  <Select value={classId} onValueChange={setClassId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map(cls => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name} - {cls.subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Date</label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Start Time</label>
                  <Input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">End Time</label>
                  <Input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Maximum Marks</label>
                <Input
                  type="number"
                  value={maxMarks}
                  onChange={(e) => setMaxMarks(e.target.value)}
                />
              </div>
              <Button 
                className="w-full" 
                onClick={handleSubmit}
                disabled={createMutation.isPending}
              >
                {createMutation.isPending ? "Creating..." : "Schedule Exam"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Exams List */}
        <section>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Upcoming & Recent Exams</h3>
          <div className="space-y-3">
            {exams.map((exam, idx) => {
              const classInfo = classes.find(c => c.id === exam.classId);
              const examDate = new Date(exam.date);
              const isPast = examDate < new Date();
              
              return (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className={`border-none shadow-sm ${isPast ? 'opacity-75' : ''}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{exam.name}</h4>
                          <p className="text-xs text-slate-500">{classInfo?.name} - {exam.subject}</p>
                        </div>
                        <Badge className={`text-[10px] ${getTypeColor(exam.type)}`}>
                          {getTypeLabel(exam.type)}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {examDate.toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {exam.startTime} - {exam.endTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText size={12} />
                          {exam.maxMarks} marks
                        </span>
                      </div>
                      {isPast && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full mt-3 text-xs"
                        >
                          <CheckCircle size={14} className="mr-1" /> Enter Marks
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
            {exams.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <FileText className="mx-auto mb-3 text-slate-300" size={40} />
                <p>No exams scheduled</p>
                <p className="text-sm">Create your first exam above</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <BottomNav role="teacher" />
    </div>
  );
}
