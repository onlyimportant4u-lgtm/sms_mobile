import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/Login";
import ParentDashboard from "@/pages/parent/Dashboard";
import TeacherDashboard from "@/pages/teacher/Dashboard";
import ParentAcademics from "@/pages/parent/Academics";
import MessagesPage from "@/pages/Messages";
import ProfilePage from "@/pages/Profile";
import TransportPage from "@/pages/parent/Transport";
import NotificationsPage from "@/pages/Notifications";
import TeacherClasses from "@/pages/teacher/Classes";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminStaff from "@/pages/admin/Staff";
import AdminAnnouncements from "@/pages/admin/Announcements";
import SettingsPage from "@/pages/Settings";
import ExamsPage from "@/pages/teacher/Exams";
import ResultsPage from "@/pages/parent/Results";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginPage} />
      
      {/* Parent Routes */}
      <Route path="/parent" component={ParentDashboard} />
      <Route path="/parent/academics" component={ParentAcademics} />
      <Route path="/parent/results" component={ResultsPage} />
      <Route path="/parent/messages">
        {() => <MessagesPage role="parent" />}
      </Route>
      <Route path="/parent/profile">
        {() => <ProfilePage role="parent" />}
      </Route>
      <Route path="/parent/transport" component={TransportPage} />
      <Route path="/parent/notifications">
        {() => <NotificationsPage role="parent" />}
      </Route>
      <Route path="/parent/settings">
        {() => <SettingsPage role="parent" />}
      </Route>

      {/* Teacher Routes */}
      <Route path="/teacher" component={TeacherDashboard} />
      <Route path="/teacher/classes" component={TeacherClasses} />
      <Route path="/teacher/exams" component={ExamsPage} />
      <Route path="/teacher/messages">
        {() => <MessagesPage role="teacher" />}
      </Route>
      <Route path="/teacher/profile">
        {() => <ProfilePage role="teacher" />}
      </Route>
      <Route path="/teacher/notifications">
        {() => <NotificationsPage role="teacher" />}
      </Route>
      <Route path="/teacher/settings">
        {() => <SettingsPage role="teacher" />}
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/staff" component={AdminStaff} />
      <Route path="/admin/announcements" component={AdminAnnouncements} />
      <Route path="/admin/messages">
        {() => <MessagesPage role="admin" />}
      </Route>
      <Route path="/admin/settings">
        {() => <SettingsPage role="admin" />}
      </Route>
      <Route path="/admin/profile">
        {() => <ProfilePage role="admin" />}
      </Route>
      <Route path="/admin/notifications">
        {() => <NotificationsPage role="admin" />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="max-w-md mx-auto bg-white dark:bg-slate-950 min-h-screen shadow-2xl overflow-hidden relative">
        <Router />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;
