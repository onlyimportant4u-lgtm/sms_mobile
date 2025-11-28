import { useState } from "react";
import { motion } from "framer-motion";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Bell, Megaphone, Calendar, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  priority: string;
  targetRole: string | null;
  createdAt: string;
}

export default function AdminAnnouncements() {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("general");
  const [priority, setPriority] = useState("normal");
  const [targetRole, setTargetRole] = useState("all");
  
  const queryClient = useQueryClient();

  const { data: announcements = [] } = useQuery<Announcement[]>({
    queryKey: ["/api/announcements"],
    queryFn: async () => {
      const res = await fetch("/api/announcements", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch announcements");
      return res.json();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create announcement");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/announcements"] });
      setIsOpen(false);
      setTitle("");
      setContent("");
      setType("general");
      setPriority("normal");
      setTargetRole("all");
      toast.success("Announcement created successfully!");
    },
    onError: () => {
      toast.error("Failed to create announcement");
    },
  });

  const handleSubmit = () => {
    if (!title || !content) {
      toast.error("Please fill in all fields");
      return;
    }
    createMutation.mutate({ title, content, type, priority, targetRole });
  };

  const getTypeIcon = (t: string) => {
    switch (t) {
      case "event": return Calendar;
      case "holiday": return Bell;
      case "academic": return Megaphone;
      default: return AlertCircle;
    }
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "urgent": return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";
      case "high": return "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400";
      default: return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Announcements" subtitle="Broadcast to community" />

      <div className="px-6 space-y-6">
        {/* Create Button */}
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="w-full gap-2">
              <Plus size={18} /> New Announcement
            </Button>
          </DialogTrigger>
          <DialogContent className="mx-4 max-w-[calc(100%-2rem)]">
            <DialogHeader>
              <DialogTitle>Create Announcement</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Title</label>
                <Input
                  placeholder="Announcement title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Content</label>
                <Textarea
                  placeholder="Write your announcement..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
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
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="holiday">Holiday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Priority</label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Target Audience</label>
                <Select value={targetRole} onValueChange={setTargetRole}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Everyone</SelectItem>
                    <SelectItem value="parent">Parents Only</SelectItem>
                    <SelectItem value="teacher">Teachers Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                className="w-full" 
                onClick={handleSubmit}
                disabled={createMutation.isPending}
              >
                {createMutation.isPending ? "Creating..." : "Create Announcement"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Announcements List */}
        <div className="space-y-3">
          {announcements.map((announcement, idx) => {
            const Icon = getTypeIcon(announcement.type);
            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="border-none shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <div className={`p-2 rounded-lg mr-3 ${getPriorityColor(announcement.priority)}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                            {announcement.title}
                          </h4>
                          <Badge variant="outline" className="text-[10px] capitalize">
                            {announcement.type}
                          </Badge>
                          {announcement.priority !== "normal" && (
                            <Badge 
                              variant={announcement.priority === "urgent" ? "destructive" : "secondary"}
                              className="text-[10px] capitalize"
                            >
                              {announcement.priority}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-2">
                          {announcement.content}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {new Date(announcement.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
          {announcements.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              <Megaphone className="mx-auto mb-3 text-slate-300" size={40} />
              <p>No announcements yet</p>
              <p className="text-sm">Create your first announcement above</p>
            </div>
          )}
        </div>
      </div>

      <BottomNavAdmin />
    </div>
  );
}
