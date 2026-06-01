import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  CircleDollarSign, 
  Users, 
  BedDouble, 
  Microscope, 
  Pill, 
  Activity, 
  FileText, 
  Settings 
} from "lucide-react";

const menu = [
  { icon: <LayoutDashboard size={20} />, title: "Dashboard", path: "/" },
  { icon: <CircleDollarSign size={20} />, title: "Revenue", path: "/revenue" },
  { icon: <Users size={20} />, title: "Patients", path: "/patients" },
  { icon: <BedDouble size={20} />, title: "Bed Management", path: "/beds" },
  { icon: <Microscope size={20} />, title: "Lab & Radiology", path: "/lab" },
  { icon: <Pill size={20} />, title: "Pharmacy", path: "/pharmacy" },
  { icon: <Activity size={20} />, title: "Operations", path: "/operations" },
  { icon: <FileText size={20} />, title: "Reports", path: "/reports" },
  { icon: <Settings size={20} />, title: "Settings", path: "/settings" }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-green-900 text-white shadow-xl flex flex-col transition-all duration-300">
      <div className="p-6 border-b border-green-800">
        <h2 className="text-2xl font-bold tracking-wider flex items-center gap-2">
          <span className="text-3xl">🏥</span> KIMS
        </h2>
        <p className="text-green-300 text-xs mt-1">Executive Dashboard</p>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.title}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-green-700 text-white font-medium shadow-md" 
                    : "text-green-100 hover:bg-green-800 hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-green-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center font-bold text-lg">
            AD
          </div>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-green-300">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
