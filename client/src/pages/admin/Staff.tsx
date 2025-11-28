import { motion } from "framer-motion";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Mail, Phone, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string | null;
}

export default function AdminStaff() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: users = [] } = useQuery<User[]>({
    queryKey: ["/api/users"],
    queryFn: async () => {
      const res = await fetch("/api/users", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    },
  });

  const teachers = users.filter(u => u.role === "teacher");
  const parents = users.filter(u => u.role === "parent");

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredParents = parents.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Staff & Users" subtitle="Manage school members" />

      <div className="px-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white dark:bg-slate-900"
          />
        </div>

        <Tabs defaultValue="teachers" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="teachers">Teachers ({teachers.length})</TabsTrigger>
            <TabsTrigger value="parents">Parents ({parents.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="teachers" className="mt-4 space-y-3">
            {filteredTeachers.map((teacher, idx) => (
              <UserCard key={teacher.id} user={teacher} idx={idx} />
            ))}
            {filteredTeachers.length === 0 && (
              <p className="text-center text-slate-500 py-8">No teachers found</p>
            )}
          </TabsContent>
          
          <TabsContent value="parents" className="mt-4 space-y-3">
            {filteredParents.map((parent, idx) => (
              <UserCard key={parent.id} user={parent} idx={idx} />
            ))}
            {filteredParents.length === 0 && (
              <p className="text-center text-slate-500 py-8">No parents found</p>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavAdmin />
    </div>
  );
}

function UserCard({ user, idx }: { user: User; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
    >
      <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-center">
            <Avatar className="h-12 w-12 mr-4">
              <AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold">
                {user.name.split(" ").map(n => n[0]).join("").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">{user.name}</h4>
                <Badge variant="outline" className="text-[10px] capitalize">
                  {user.role}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <Mail size={12} /> {user.email}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
