import { IndianRupee, Users, CircleDollarSign, Pill, DownloadCloud } from 'lucide-react';
import KPICard from '../components/KPICard';
import RevenueTrendChart from '../charts/RevenueTrendChart';
import PatientChart from '../charts/PatientChart';
import { exportToPDF } from '../utils/exportUtils';

export default function Dashboard() {
  return (
    <div className="space-y-6 fade-in" id="dashboard-content">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-gray-800">Executive Summary</h2>
        <div className="flex gap-3">
          <button 
            onClick={() => exportToPDF('dashboard-content')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition-colors shadow-sm"
          >
            <DownloadCloud size={16} /> Export PDF
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors shadow-sm font-medium">
            Quick Actions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="MTD Revenue" 
          value="₹32.79 Cr" 
          subtitle="vs ₹28.5 Cr last month"
          trend="+15%"
          icon={<IndianRupee size={24} />}
          colorClass="text-emerald-600"
          bgClass="bg-emerald-100"
        />
        <KPICard 
          title="Yesterday Revenue" 
          value="₹97.86 L" 
          subtitle="Average: ₹92 L/day"
          trend="+6.3%"
          icon={<CircleDollarSign size={24} />}
          colorClass="text-blue-600"
          bgClass="bg-blue-100"
        />
        <KPICard 
          title="Total Visits (MTD)" 
          value="12,407" 
          subtitle="OP: 5,589 | IP: 6,818"
          trend="+8%"
          icon={<Users size={24} />}
          colorClass="text-purple-600"
          bgClass="bg-purple-100"
        />
        <KPICard 
          title="Pharmacy Collection" 
          value="₹18.11 L" 
          subtitle="Yesterday collection"
          trend="-2.1%"
          icon={<Pill size={24} />}
          colorClass="text-amber-600"
          bgClass="bg-amber-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2">
          <RevenueTrendChart />
        </div>
        <div className="col-span-1">
          <PatientChart />
        </div>
      </div>
    </div>
  );
}
