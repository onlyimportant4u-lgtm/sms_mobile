import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export default function TransportPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 flex flex-col">
      <Header title="Transport" subtitle="Track School Bus #42" />

      {/* Mock Map View */}
      <div className="flex-1 bg-slate-200 relative w-full min-h-[400px]">
        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Neighborhood_Map.png')] bg-cover bg-center opacity-50 grayscale mix-blend-multiply"></div>
        
        {/* Bus Marker */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="bg-white p-1 rounded-lg shadow-md mb-2">
            <span className="text-xs font-bold px-2">Bus #42</span>
          </div>
          <div className="w-12 h-12 bg-indigo-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white animate-bounce">
            <Navigation size={24} className="fill-current" />
          </div>
        </div>

        {/* Route Line (Mock) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50" style={{ strokeDasharray: "10,10" }}>
          <path d="M100,600 C200,400 150,300 200,250 S300,100 400,100" stroke="#4f46e5" strokeWidth="4" fill="none" />
        </svg>
      </div>

      {/* Info Sheet */}
      <div className="bg-white dark:bg-slate-900 rounded-t-[2rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] p-6 -mt-6 relative z-10">
        <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Arriving in 5 mins</h3>
            <p className="text-slate-500 text-sm">2 stops away</p>
          </div>
          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none px-3 py-1 h-auto text-sm">
            On Time
          </Badge>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <AvatarPlaceholder name="D" color="bg-orange-500" />
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 dark:text-white">David Miller</h4>
              <p className="text-xs text-slate-500">Driver • +1 234 567 890</p>
            </div>
            <button className="p-3 bg-green-500 text-white rounded-full shadow-md hover:bg-green-600 transition-colors">
              <Phone size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InfoCard icon={Clock} label="Drop Time" value="03:45 PM" />
            <InfoCard icon={MapPin} label="Distance" value="1.2 km" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AvatarPlaceholder({ name, color }: any) {
  return (
    <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm`}>
      {name}
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: any) {
  return (
    <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl">
      <div className="flex items-center gap-2 mb-2 text-slate-400">
        <Icon size={16} />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="font-bold text-slate-900 dark:text-white text-lg">{value}</p>
    </div>
  );
}