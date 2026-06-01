import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Revenue from "./pages/Revenue";
import Patients from "./pages/Patients";
import BedManagement from "./pages/BedManagement";
import LabRadiology from "./pages/LabRadiology";
import Pharmacy from "./pages/Pharmacy";
import Operations from "./pages/Operations";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-green-50 overflow-hidden font-sans">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-green-50 p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/revenue" element={<Revenue />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/beds" element={<BedManagement />} />
              <Route path="/lab" element={<LabRadiology />} />
              <Route path="/pharmacy" element={<Pharmacy />} />
              <Route path="/operations" element={<Operations />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
