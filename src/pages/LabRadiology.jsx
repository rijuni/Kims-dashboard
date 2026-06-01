import React, { useState } from "react";
import DiagnosticsChart from '../charts/DiagnosticsChart';
import UploadWidget from '../components/UploadWidget';

export default function LabRadiology() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">🧪 Lab & Radiology</h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="Pathology Tests" onClick={() => setActiveTab("pathology")} active={activeTab === "pathology"} />
        <MenuButton text="Radiology Scans" onClick={() => setActiveTab("radiology")} active={activeTab === "radiology"} />
        <MenuButton text="Turnaround Time (TAT)" onClick={() => setActiveTab("tat")} active={activeTab === "tat"} />
        <MenuButton text="Pending Reports" onClick={() => setActiveTab("pending")} active={activeTab === "pending"} />
        <MenuButton text="Data Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="Total Tests Today" value="1,245" icon="🔬" />
            <Card title="Scans Today" value="342" icon="🏥" />
            <Card title="Average TAT" value="3.5 Hrs" icon="⏱️" />
            <Card title="Diagnostics Rev." value="₹12.5 L" icon="💰" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DiagnosticsChart />
            <ReportTable
              title="⚠️ Alerts & Outliers"
              data={[
                ["Critical Values Reported", "14 Cases"],
                ["Pending > 24Hrs", "5 Routine Tests"],
                ["Machine Calibration", "MRI Scanner due at 5 PM"]
              ]}
            />
          </div>
        </div>
      )}

      {/* PATHOLOGY */}
      {activeTab === "pathology" && (
        <ReportTable
          title="🔬 Pathology Sub-Departments"
          data={[
            ["Biochemistry", "650 Tests"],
            ["Hematology", "420 Tests"],
            ["Microbiology", "120 Tests"],
            ["Histopathology", "55 Tests"]
          ]}
        />
      )}

      {/* RADIOLOGY */}
      {activeTab === "radiology" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="X-Ray" value="180 Scans" icon="🦴" />
          <Card title="Ultrasound (USG)" value="95 Scans" icon="👶" />
          <Card title="MRI / CT Scan" value="67 Scans" icon="🧠" />
        </div>
      )}

      {/* TAT */}
      {activeTab === "tat" && (
        <ReportTable
          title="⏱️ Turnaround Time Analytics"
          data={[
            ["Routine Bloods", "Target: 4 Hrs | Actual: 3.2 Hrs"],
            ["Urgent / STAT", "Target: 1 Hr | Actual: 55 Mins"],
            ["X-Ray Reports", "Target: 2 Hrs | Actual: 1.5 Hrs"],
            ["MRI Reports", "Target: 24 Hrs | Actual: 18 Hrs"]
          ]}
        />
      )}

      {/* PENDING */}
      {activeTab === "pending" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">⏳ Pending Reports Queue</h2>
          <table className="w-full text-left text-gray-700">
            <tbody>
              <tr className="border-b"><td className="py-3">IPD Patient Tests</td><td className="py-3 font-bold text-orange-500">24 Pending</td></tr>
              <tr className="border-b"><td className="py-3">OPD Patient Tests</td><td className="py-3 font-bold text-gray-900">112 Pending</td></tr>
              <tr><td className="py-3">Outsourced Tests</td><td className="py-3 font-bold text-orange-500">8 Pending</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <UploadWidget title="Upload LIS/PACS Data" />
        </div>
      )}
    </div>
  );
}

function MenuButton({ text, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`shadow-sm px-4 py-2 rounded-lg font-medium transition-colors ${
        active ? "bg-green-600 text-white" : "bg-white text-gray-700 hover:bg-green-100"
      }`}
    >
      {text}
    </button>
  );
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-2">{value}</h2>
        </div>
        <div className="text-4xl bg-gray-50 p-2 rounded-lg">{icon}</div>
      </div>
    </div>
  );
}

function ReportTable({ title, data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-5 text-gray-800">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-gray-700">
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                <td className="py-4 px-2">{row[0]}</td>
                <td className="py-4 px-2 font-bold text-gray-900">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
