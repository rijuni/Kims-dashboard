import { Bell, Search } from "lucide-react";

export default function Header() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="bg-white shadow-sm border-b border-green-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-green-800 hidden md:block">
          Hospital Analytics Overview
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search reports..." 
            className="pl-10 pr-4 py-2 bg-green-50 border border-green-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent w-64 transition-all"
          />
        </div>

        <div className="text-sm font-medium text-gray-500 hidden sm:block">
          {currentDate}
        </div>

        <button className="relative p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}
