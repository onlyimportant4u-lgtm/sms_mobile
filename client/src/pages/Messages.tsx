import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BottomNav } from "@/components/BottomNav";
import { BottomNavAdmin } from "@/components/BottomNavAdmin";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  ArrowLeft, 
  Send, 
  Search,
  Check,
  CheckCheck,
  MessageCircle
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface User {
  id: string;
  name: string;
  role: string;
  avatar: string | null;
  email: string;
}

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  read: boolean;
  createdAt: string;
}

interface ConversationUser extends User {
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
}

export default function MessagesPage({ role }: { role: "parent" | "teacher" | "admin" }) {
  const [selectedUser, setSelectedUser] = useState<ConversationUser | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: currentUser } = useQuery<{ user: User }>({
    queryKey: ["/api/auth/me"],
    queryFn: async () => {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    },
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery<ConversationUser[]>({
    queryKey: ["/api/messages/contacts"],
    queryFn: async () => {
      const res = await fetch("/api/messages/contacts", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch contacts");
      return res.json();
    },
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages", selectedUser?.id],
    queryFn: async () => {
      if (!selectedUser?.id) return [];
      const res = await fetch(`/api/messages/${selectedUser.id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch messages");
      return res.json();
    },
    enabled: !!selectedUser?.id,
    refetchInterval: 3000,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (text: string) => {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ receiverId: selectedUser?.id, text }),
      });
      if (!res.ok) throw new Error("Failed to send message");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages", selectedUser?.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/messages/contacts"] });
      setNewMessage("");
    },
    onError: () => {
      toast.error("Failed to send message");
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedUser) {
      sendMessageMutation.mutate(newMessage.trim());
    }
  };

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (selectedUser) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedUser(null)}
              className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              <ArrowLeft size={24} className="text-slate-700 dark:text-white" />
            </button>
            <Avatar className="h-10 w-10">
              <AvatarImage src={selectedUser.avatar || undefined} />
              <AvatarFallback className="bg-indigo-100 text-indigo-700 font-bold">
                {selectedUser.name.split(" ").map(n => n[0]).join("").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="font-bold text-slate-900 dark:text-white">{selectedUser.name}</h2>
              <p className="text-xs text-slate-500 capitalize">{selectedUser.role}</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messagesLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className={cn("flex", i % 2 === 0 ? "justify-end" : "justify-start")}>
                  <Skeleton className="h-12 w-48 rounded-2xl" />
                </div>
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <MessageCircle size={48} className="mb-4 opacity-50" />
              <p className="text-center">No messages yet.<br />Start a conversation!</p>
            </div>
          ) : (
            <AnimatePresence>
              {messages.map((msg, idx) => {
                const isMe = msg.senderId === currentUser?.user.id;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    className={cn("flex", isMe ? "justify-end" : "justify-start")}
                  >
                    <div className={cn(
                      "max-w-[80%] px-4 py-2.5 rounded-2xl",
                      isMe 
                        ? "bg-indigo-600 text-white rounded-br-md" 
                        : "bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-md shadow-sm"
                    )}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <div className={cn(
                        "flex items-center justify-end gap-1 mt-1",
                        isMe ? "text-indigo-200" : "text-slate-400"
                      )}>
                        <span className="text-[10px]">{formatTime(msg.createdAt)}</span>
                        {isMe && (
                          msg.read ? <CheckCheck size={12} /> : <Check size={12} />
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 p-4 pb-24">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-5"
            />
            <button 
              type="submit"
              disabled={!newMessage.trim() || sendMessageMutation.isPending}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                newMessage.trim() 
                  ? "bg-indigo-600 text-white hover:bg-indigo-700" 
                  : "bg-slate-200 text-slate-400"
              )}
            >
              <Send size={20} className={newMessage.trim() ? "" : ""} />
            </button>
          </form>
        </div>

        {role === "admin" ? <BottomNavAdmin /> : <BottomNav role={role} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      {/* Header */}
      <div className="bg-indigo-600 pt-12 pb-8 px-6 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="bg-white/90 dark:bg-slate-800 border-none rounded-full pl-11 h-11"
            />
          </div>
        </div>
      </div>

      {/* Contacts List */}
      <div className="px-6 -mt-4 space-y-3">
        {contactsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="border-none shadow-sm">
                <CardContent className="p-4 flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredContacts.length === 0 ? (
          <Card className="border-none shadow-sm">
            <CardContent className="p-8 text-center text-slate-500">
              <MessageCircle size={40} className="mx-auto mb-4 opacity-50" />
              <p>No contacts found</p>
              <p className="text-sm text-slate-400 mt-1">
                {role === "parent" 
                  ? "Teachers will appear here once they message you" 
                  : "Parents will appear here once they message you"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredContacts.map((contact, idx) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card 
                className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedUser(contact)}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={contact.avatar || undefined} />
                      <AvatarFallback className="bg-indigo-100 text-indigo-700 font-bold">
                        {contact.name.split(" ").map(n => n[0]).join("").toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {contact.unreadCount && contact.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                        {contact.unreadCount}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-slate-900 dark:text-white">{contact.name}</h3>
                      {contact.lastMessageTime && (
                        <span className="text-xs text-slate-400">{formatTime(contact.lastMessageTime)}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 truncate">
                      {contact.lastMessage || `${contact.role.charAt(0).toUpperCase() + contact.role.slice(1)} • ${contact.email}`}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {role === "admin" ? <BottomNavAdmin /> : <BottomNav role={role} />}
    </div>
  );
}
